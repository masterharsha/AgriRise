const express = require('express');
const router = express.Router();
const { GoogleGenerativeAI } = require('@google/generative-ai');

// Initialize Gemini AI
let genAI;
let model;

if (process.env.GEMINI_API_KEY) {
  genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
  model = genAI.getGenerativeModel({ model: "gemini-pro" });
  console.log('✅ Gemini AI initialized');
} else {
  console.warn('⚠️  GEMINI_API_KEY not found. AI responses will use fallback.');
}

// Ask Gemini AI a question with agricultural context
router.post('/ask', async (req, res) => {
  try {
    const { question, context, language } = req.body;

    if (!question) {
      return res.status(400).json({
        success: false,
        error: 'Question is required'
      });
    }

    // Build context for agricultural AI
    const farmerContext = context || {};
    const contextPrompt = `
You are an expert agricultural assistant helping Indian farmers. 
Answer in simple, practical language that farmers can understand.

Farmer's Details:
- Crop: ${farmerContext.crop || 'Not specified'}
- Land Size: ${farmerContext.landSize || 'Not specified'} acres
- Soil Type: ${farmerContext.soilType || 'Not specified'}
- Water Source: ${farmerContext.waterSource || 'Not specified'}
- Location: ${farmerContext.village || 'Not specified'}, ${farmerContext.state || 'India'}

Question: ${question}

Provide a helpful, practical answer focused on:
1. Actionable advice
2. Local context and practices
3. Cost-effective solutions
4. Weather and season considerations
5. Government schemes if relevant

Keep the answer concise (2-3 paragraphs maximum) and practical.
`;

    let answer;

    if (model) {
      // Use Gemini AI
      const result = await model.generateContent(contextPrompt);
      const response = await result.response;
      answer = response.text();
    } else {
      // Fallback response if Gemini not configured
      answer = generateFallbackAnswer(question, farmerContext);
    }

    res.json({
      success: true,
      question: question,
      answer: answer,
      language: language || 'en'
    });

  } catch (error) {
    console.error('Gemini API Error:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to generate response',
      fallback: generateFallbackAnswer(req.body.question, req.body.context || {})
    });
  }
});

// Generate fallback answer when Gemini is not available
function generateFallbackAnswer(question, context) {
  const lowerQuestion = question.toLowerCase();

  // Fertilizer questions
  if (lowerQuestion.includes('fertilizer') || lowerQuestion.includes('npk')) {
    return `For ${context.crop || 'your crop'} on ${context.soilType || 'your soil'}, I recommend:
    
1. NPK ratio of 19:19:19 for balanced growth
2. Apply 2-3 bags per acre depending on soil fertility
3. Best time: Early morning, avoid application before heavy rain
4. Split application: 50% at planting, 50% at flowering stage

Cost-effective option: Mix with organic compost to reduce chemical fertilizer usage by 30%. Contact dealer at 7349546345 for competitive prices.`;
  }

  // Irrigation questions
  if (lowerQuestion.includes('water') || lowerQuestion.includes('irrigation')) {
    return `For ${context.crop || 'your crop'} with ${context.waterSource || 'your water source'}:

1. Water requirement: ${context.crop === 'rice' ? 'High - flood irrigation' : 'Moderate - drip/sprinkler recommended'}
2. Frequency: Check soil moisture - irrigate when top 2-3 inches are dry
3. Best time: Early morning or evening to reduce evaporation
4. Save water: Use drip irrigation to reduce water usage by 40%

Monitor soil moisture regularly and adjust based on weather conditions.`;
  }

  // Pest/disease questions
  if (lowerQuestion.includes('pest') || lowerQuestion.includes('disease') || lowerQuestion.includes('insect')) {
    return `For pest and disease management in ${context.crop || 'your crop'}:

1. Prevention: Maintain proper plant spacing for air circulation
2. Regular monitoring: Check leaves weekly for early signs
3. Organic solution: Neem oil spray (5ml per liter water)
4. Chemical control: Use only if infestation is severe - consult local agriculture officer

Upload crop photos in the Pest Detection feature for AI-powered identification and specific remedies.`;
  }

  // Market/selling questions
  if (lowerQuestion.includes('market') || lowerQuestion.includes('price') || lowerQuestion.includes('sell')) {
    return `For selling ${context.crop || 'your crop'}:

1. Current market trend: Prices vary by season and demand
2. Best time to sell: Monitor the Market Prices feature for 7-day forecast
3. Direct buyers: Contact 7349546345 or 7975893443 to avoid middlemen
4. Storage: If prices are low, store in proper facilities and sell when prices rise

Check government mandi prices regularly and negotiate based on quality of your produce.`;
  }

  // Government scheme questions
  if (lowerQuestion.includes('subsidy') || lowerQuestion.includes('loan') || lowerQuestion.includes('scheme') || lowerQuestion.includes('government')) {
    return `Government support for farmers:

1. PM-KISAN: ₹6,000/year direct income support - Check eligibility in Government Schemes section
2. Kisan Credit Card: Up to ₹3 lakhs at 7% interest for farm inputs
3. Soil Health Card: Free soil testing and nutrient management advice
4. Crop insurance: Pradhan Mantri Fasal Bima Yojana protects against crop loss

Visit your nearest agriculture office or use the Government Subsidies feature to check eligibility and apply online.`;
  }

  // Generic agricultural advice
  return `Based on your ${context.crop || 'crop'} farming on ${context.landSize || 'your'} acres:

1. Soil preparation: Test soil health and add organic matter before planting
2. Timely operations: Follow crop calendar for your region
3. Integrated approach: Combine traditional knowledge with modern techniques
4. Record keeping: Maintain records of expenses and yields for better planning

For specific guidance, please:
- Use the Crop Recommendation feature for personalized crop selection
- Check Smart Irrigation for water management
- Monitor Market Prices for better selling decisions
- Explore Government Schemes for financial support

Feel free to ask more specific questions about fertilizers, pest control, irrigation, or market prices.`;
}

module.exports = router;
