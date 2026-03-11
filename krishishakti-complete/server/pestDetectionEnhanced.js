const express = require('express');
const router = express.Router();
const { GoogleGenerativeAI } = require("@google/generative-ai");
const multer = require('multer');
const fs = require('fs');

// Initialize Gemini AI
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY || '');

// Configure multer for file uploads
const upload = multer({
  dest: 'uploads/',
  limits: { fileSize: 5 * 1024 * 1024 }, // 5MB limit
  fileFilter: (req, file, cb) => {
    if (file.mimetype.startsWith('image/')) {
      cb(null, true);
    } else {
      cb(new Error('Only image files are allowed'));
    }
  }
});

// Disease remedies database
const DISEASE_REMEDIES = {
  'Early Blight': {
    organic: ['Remove infected leaves', 'Apply neem oil spray', 'Use copper-based fungicide'],
    chemical: ['Mancozeb 75% WP @ 2g/liter', 'Chlorothalonil @ 2ml/liter'],
    prevention: ['Crop rotation', 'Proper spacing', 'Avoid overhead irrigation']
  },
  'Late Blight': {
    organic: ['Bordeaux mixture spray', 'Remove infected plants', 'Improve air circulation'],
    chemical: ['Metalaxyl + Mancozeb @ 2.5g/liter', 'Cymoxanil + Mancozeb @ 2g/liter'],
    prevention: ['Plant resistant varieties', 'Avoid wet foliage', 'Remove volunteer plants']
  },
  'Leaf Spot': {
    organic: ['Neem oil spray', 'Garlic-chili spray', 'Remove infected leaves'],
    chemical: ['Copper oxychloride @ 3g/liter', 'Carbendazim @ 1g/liter'],
    prevention: ['Proper plant spacing', 'Avoid overhead watering', 'Remove plant debris']
  },
  'Powdery Mildew': {
    organic: ['Milk spray (1:9 ratio)', 'Baking soda solution', 'Sulfur dust'],
    chemical: ['Hexaconazole @ 1ml/liter', 'Triadimefon @ 1g/liter'],
    prevention: ['Good air circulation', 'Avoid excess nitrogen', 'Morning watering only']
  },
  'Bacterial Wilt': {
    organic: ['Remove infected plants', 'Use disease-free seeds', 'Soil solarization'],
    chemical: ['Streptocycline @ 0.5g/liter', 'Copper oxychloride @ 3g/liter'],
    prevention: ['Crop rotation (3-4 years)', 'Use resistant varieties', 'Proper drainage']
  },
  'Mosaic Virus': {
    organic: ['Remove infected plants immediately', 'Control aphid vectors', 'Use virus-free seeds'],
    chemical: ['No chemical cure - control vectors with Imidacloprid @ 0.5ml/liter'],
    prevention: ['Control aphids', 'Remove weed hosts', 'Use certified seeds']
  },
  'Root Rot': {
    organic: ['Improve drainage', 'Reduce watering', 'Apply Trichoderma'],
    chemical: ['Metalaxyl @ 2g/liter', 'Fosetyl-Al @ 2.5g/liter'],
    prevention: ['Avoid overwatering', 'Ensure good drainage', 'Use raised beds']
  },
  'Anthracnose': {
    organic: ['Remove infected fruits', 'Neem oil spray', 'Copper fungicide'],
    chemical: ['Mancozeb @ 2.5g/liter', 'Carbendazim @ 1g/liter'],
    prevention: ['Crop rotation', 'Avoid fruit injury', 'Harvest at proper maturity']
  }
};

// Analyze image using Gemini Vision
router.post('/analyze', upload.single('image'), async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ error: 'No image file uploaded' });
    }

    const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });

    // Read image file
    const imageData = fs.readFileSync(req.file.path);
    const base64Image = imageData.toString('base64');

    const prompt = `You are an expert agricultural pathologist. Analyze this plant/crop image and identify any diseases, pests, or health issues.

Provide your response in the following JSON format:
{
  "disease": "Name of the disease (or 'Healthy' if no issues found)",
  "confidence": 85,
  "severity": "Low/Medium/High",
  "affectedParts": ["leaves", "stem", etc.],
  "description": "Brief description of the disease"
}

Be specific and accurate. If you cannot identify the disease with confidence, say "Unknown Disease" and suggest consulting an expert.`;

    const result = await model.generateContent([
      prompt,
      {
        inlineData: {
          mimeType: req.file.mimetype,
          data: base64Image
        }
      }
    ]);

    const response = await result.response;
    let analysisText = response.text();

    // Clean up the file
    fs.unlinkSync(req.file.path);

    // Try to parse JSON from response
    let analysis;
    try {
      // Extract JSON from markdown code blocks if present
      const jsonMatch = analysisText.match(/```json\n([\s\S]*?)\n```/) || analysisText.match(/\{[\s\S]*\}/);
      if (jsonMatch) {
        analysis = JSON.parse(jsonMatch[1] || jsonMatch[0]);
      } else {
        throw new Error('No JSON found in response');
      }
    } catch (parseError) {
      // Fallback: create analysis from text
      analysis = {
        disease: 'Disease Detected',
        confidence: 75,
        severity: 'Medium',
        affectedParts: ['leaves'],
        description: analysisText
      };
    }

    // Get remedies
    const remedies = DISEASE_REMEDIES[analysis.disease] || DISEASE_REMEDIES['Leaf Spot'];

    // Calculate outbreak risk
    const { humidity, temperature } = req.body;
    let outbreakRisk = 20;

    if (humidity > 80) outbreakRisk += 20;
    if (humidity > 70) outbreakRisk += 10;
    if (temperature > 25 && temperature < 30) outbreakRisk += 15;

    res.json({
      disease: analysis.disease,
      confidence: analysis.confidence,
      severity: analysis.severity,
      description: analysis.description,
      affectedParts: analysis.affectedParts,
      remedies: {
        organic: remedies.organic,
        chemical: remedies.chemical,
        prevention: remedies.prevention
      },
      outbreakRisk: {
        percentage: Math.min(outbreakRisk, 95),
        level: outbreakRisk > 60 ? 'High' : outbreakRisk > 30 ? 'Medium' : 'Low',
        factors: [
          `Humidity: ${humidity || 72}%`,
          `Temperature: ${temperature || 28}°C`,
          `Current season conditions`
        ]
      }
    });

  } catch (error) {
    console.error('Pest detection error:', error);

    // Clean up file if it exists
    if (req.file && fs.existsSync(req.file.path)) {
      fs.unlinkSync(req.file.path);
    }

    res.status(500).json({
      error: 'Failed to analyze image',
      message: error.message
    });
  }
});

// Get disease info
router.get('/disease/:diseaseName', (req, res) => {
  const disease = req.params.diseaseName;
  const remedies = DISEASE_REMEDIES[disease];

  if (!remedies) {
    return res.status(404).json({ error: 'Disease not found in database' });
  }

  res.json({
    disease: disease,
    remedies: remedies
  });
});

module.exports = router;
