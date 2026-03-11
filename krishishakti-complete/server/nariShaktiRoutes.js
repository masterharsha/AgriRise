const express = require('express');
const router = express.Router();

// Poultry Management Database
const POULTRY_BREEDS = {
  'Layer': {
    purpose: 'Egg Production',
    breeds: ['White Leghorn', 'Rhode Island Red', 'ISA Brown'],
    eggProduction: '280-300 eggs/year',
    maturityAge: '18-20 weeks',
    feedPerDay: '110-120 grams',
    lifespan: '2-3 years'
  },
  'Broiler': {
    purpose: 'Meat Production',
    breeds: ['Cobb', 'Ross', 'Hubbard'],
    weight: '2-2.5 kg in 6-7 weeks',
    feedPerDay: '150-180 grams',
    feedConversion: '1.6-1.8',
    readyForMarket: '40-45 days'
  },
  'Dual Purpose': {
    purpose: 'Eggs + Meat',
    breeds: ['Aseel', 'Kadaknath', 'Gramapriya'],
    eggProduction: '160-180 eggs/year',
    weight: '1.5-2 kg',
    feedPerDay: '100-110 grams'
  }
};

const POULTRY_DISEASES = {
  'Ranikhet (Newcastle Disease)': {
    symptoms: ['Respiratory distress', 'Nervous signs', 'Diarrhea', 'Drop in egg production'],
    treatment: 'No cure - Vaccination is prevention',
    vaccination: 'F1 strain at day 7, R2B at 6 weeks',
    prevention: 'Regular vaccination, biosecurity'
  },
  'Coccidiosis': {
    symptoms: ['Bloody diarrhea', 'Weakness', 'Ruffled feathers', 'Poor growth'],
    treatment: 'Amprolium or Sulfaquinoxaline in water',
    prevention: 'Clean litter, anticoccidial feed'
  },
  'Fowl Pox': {
    symptoms: ['Wartlike lesions on comb and wattles', 'Reduced egg production'],
    treatment: 'Vaccination, remove scabs gently',
    prevention: 'Vaccinate at 6-8 weeks'
  }
};

// Horticulture Database
const KITCHEN_GARDEN_CROPS = {
  'Tomato': {
    season: 'Year-round',
    spacing: '60cm x 45cm',
    duration: '70-90 days',
    yield: '4-6 kg per plant',
    careInstructions: 'Staking required, regular watering, prune suckers'
  },
  'Chilli': {
    season: 'Year-round',
    spacing: '45cm x 45cm',
    duration: '90-120 days',
    yield: '1-2 kg per plant',
    careInstructions: 'Well-drained soil, moderate watering'
  },
  'Coriander': {
    season: 'Winter',
    spacing: '20cm x 10cm',
    duration: '40-45 days',
    yield: '500g per sq meter',
    careInstructions: 'Partial shade, regular watering, harvest leaves frequently'
  },
  'Spinach': {
    season: 'Winter',
    spacing: '30cm x 15cm',
    duration: '40-50 days',
    yield: '2-3 kg per sq meter',
    careInstructions: 'Rich soil, regular watering, harvest outer leaves'
  },
  'Mint': {
    season: 'Year-round',
    spacing: '30cm x 30cm',
    duration: 'Perennial',
    yield: 'Continuous harvest',
    careInstructions: 'Partial shade, moist soil, trim regularly'
  },
  'Brinjal': {
    season: 'Summer-Monsoon',
    spacing: '60cm x 60cm',
    duration: '90-120 days',
    yield: '3-5 kg per plant',
    careInstructions: 'Staking, regular watering, fruit fly control'
  }
};

// Livestock Database
const LIVESTOCK_BREEDS = {
  'Cow': {
    milkBreeds: ['Gir', 'Sahiwal', 'Red Sindhi', 'Jersey', 'HF Cross'],
    avgMilk: '10-20 liters/day',
    feedRequired: '25-30 kg green fodder + 5-8 kg concentrate',
    calfInterval: '12-13 months',
    lifespan: '15-20 years'
  },
  'Buffalo': {
    milkBreeds: ['Murrah', 'Mehsana', 'Jaffarabadi', 'Surti'],
    avgMilk: '8-16 liters/day',
    feedRequired: '30-35 kg green fodder + 4-6 kg concentrate',
    calfInterval: '14-15 months',
    lifespan: '18-25 years'
  },
  'Goat': {
    breeds: ['Jamunapari', 'Sirohi', 'Barbari', 'Osmanabadi'],
    milkProduction: '1-3 liters/day',
    kidding: '2 times a year, 1-3 kids',
    feedRequired: '3-5 kg green fodder + 250-500g concentrate',
    marketWeight: '25-40 kg in 10-12 months'
  }
};

const LIVESTOCK_DISEASES = {
  'Foot and Mouth Disease (FMD)': {
    symptoms: ['Fever', 'Blisters in mouth and feet', 'Excessive salivation', 'Reduced milk'],
    treatment: 'Supportive care, antiseptic wash',
    vaccination: 'Twice yearly',
    prevention: 'Regular vaccination, isolation of sick animals'
  },
  'Mastitis': {
    symptoms: ['Swollen udder', 'Hot and painful teats', 'Abnormal milk', 'Reduced milk'],
    treatment: 'Antibiotics, anti-inflammatory, gentle milking',
    prevention: 'Clean milking, teat dipping, proper nutrition'
  },
  'Worms (Internal Parasites)': {
    symptoms: ['Weight loss', 'Poor coat', 'Diarrhea', 'Anemia'],
    treatment: 'Deworming medicine (Albendazole, Fenbendazole)',
    prevention: 'Regular deworming every 3-4 months'
  }
};

// 1. Poultry Management Routes

router.post('/poultry/breed-recommendation', (req, res) => {
  const { purpose, space, budget } = req.body;

  try {
    let recommendedType = 'Layer';
    if (purpose === 'meat') recommendedType = 'Broiler';
    if (purpose === 'both') recommendedType = 'Dual Purpose';

    const breedInfo = POULTRY_BREEDS[recommendedType];

    res.json({
      success: true,
      recommendedType,
      breedInfo,
      suggestedCount: Math.min(Math.floor(space / 2), Math.floor(budget / 300)),
      estimatedInvestment: {
        chicks: 'Rs 50-80 per chick',
        feed: 'Rs 30-35 per kg',
        housing: 'Rs 200-300 per bird (one-time)'
      }
    });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

router.post('/poultry/feed-calculator', (req, res) => {
  const { birdCount, birdType, age } = req.body;

  try {
    const breedData = POULTRY_BREEDS[birdType] || POULTRY_BREEDS['Layer'];
    const feedPerBird = parseInt(breedData.feedPerDay) || 110;
    const totalFeedPerDay = (feedPerBird * birdCount) / 1000; // in kg

    const monthlyCost = totalFeedPerDay * 30 * 35; // Rs 35 per kg average

    res.json({
      success: true,
      birdCount,
      feedPerBird: `${feedPerBird}g`,
      totalFeedPerDay: `${totalFeedPerDay.toFixed(2)} kg`,
      monthlyFeed: `${(totalFeedPerDay * 30).toFixed(1)} kg`,
      monthlyCost: `Rs ${Math.round(monthlyCost)}`,
      feedType: age < 8 ? 'Starter feed' : age < 20 ? 'Grower feed' : 'Layer/Finisher feed'
    });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

router.post('/poultry/egg-profit-calculator', (req, res) => {
  const { birdCount, eggPrice } = req.body;

  try {
    const eggsPerBirdPerDay = 0.8; // 80% laying rate
    const eggsPerDay = birdCount * eggsPerBirdPerDay;
    const monthlyEggs = eggsPerDay * 30;

    const revenue = monthlyEggs * eggPrice;
    const feedCost = birdCount * 0.11 * 30 * 35; // 110g per bird per day
    const otherCosts = birdCount * 20; // Rs 20 per bird for misc

    const profit = revenue - feedCost - otherCosts;

    res.json({
      success: true,
      birdCount,
      eggsPerDay: Math.round(eggsPerDay),
      monthlyEggs: Math.round(monthlyEggs),
      revenue: Math.round(revenue),
      feedCost: Math.round(feedCost),
      otherCosts,
      profit: Math.round(profit),
      profitPerBird: Math.round(profit / birdCount)
    });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

router.post('/poultry/disease-detection', (req, res) => {
  const { symptoms } = req.body;

  try {
    const symptomList = symptoms.toLowerCase();
    const possibleDiseases = [];

    for (const [disease, info] of Object.entries(POULTRY_DISEASES)) {
      const matchCount = info.symptoms.filter(s =>
        symptomList.includes(s.toLowerCase())
      ).length;

      if (matchCount > 0) {
        possibleDiseases.push({
          disease,
          confidence: Math.round((matchCount / info.symptoms.length) * 100),
          ...info
        });
      }
    }

    possibleDiseases.sort((a, b) => b.confidence - a.confidence);

    res.json({
      success: true,
      possibleDiseases: possibleDiseases.slice(0, 3),
      recommendation: 'Consult veterinarian for accurate diagnosis'
    });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// 2. Horticulture Routes

router.get('/horticulture/kitchen-garden-plan', (req, res) => {
  const { area, season } = req.query;

  try {
    const areaNum = parseFloat(area) || 100; // sq ft
    const currentSeason = season || 'Year-round';

    const suitableCrops = Object.entries(KITCHEN_GARDEN_CROPS)
      .filter(([crop, info]) =>
        info.season === currentSeason || info.season === 'Year-round'
      )
      .map(([crop, info]) => ({ crop, ...info }));

    res.json({
      success: true,
      area: `${areaNum} sq ft`,
      season: currentSeason,
      recommendedCrops: suitableCrops,
      layout: generateGardenLayout(areaNum, suitableCrops)
    });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

function generateGardenLayout(area, crops) {
  const layout = [];
  let remainingArea = area;

  crops.forEach((crop, index) => {
    if (index < 4 && remainingArea > 0) {
      const allocatedArea = Math.min(area / 4, remainingArea);
      layout.push({
        crop: crop.crop,
        area: `${Math.round(allocatedArea)} sq ft`,
        estimatedPlants: Math.floor(allocatedArea / 4)
      });
      remainingArea -= allocatedArea;
    }
  });

  return layout;
}

router.post('/horticulture/harvest-prediction', (req, res) => {
  const { crop, plantedDate, plantCount } = req.body;

  try {
    const cropInfo = KITCHEN_GARDEN_CROPS[crop];
    if (!cropInfo) {
      return res.status(404).json({ success: false, error: 'Crop not found' });
    }

    const daysToHarvest = parseInt(cropInfo.duration.split('-')[1]) || 90;
    const plantedDateObj = new Date(plantedDate);
    const harvestDate = new Date(plantedDateObj);
    harvestDate.setDate(harvestDate.getDate() + daysToHarvest);

    const avgYield = parseFloat(cropInfo.yield.split('-')[0]) || 2;
    const totalYield = avgYield * plantCount;

    res.json({
      success: true,
      crop,
      plantCount,
      plantedDate,
      harvestDate: harvestDate.toISOString().split('T')[0],
      daysRemaining: Math.max(0, Math.floor((harvestDate - new Date()) / (1000 * 60 * 60 * 24))),
      estimatedYield: `${totalYield.toFixed(1)} kg`,
      careInstructions: cropInfo.careInstructions
    });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// 3. Livestock Routes

router.post('/livestock/milk-production-tracker', (req, res) => {
  const { animalType, animalCount, avgMilkPerAnimal, milkPrice } = req.body;

  try {
    const dailyProduction = animalCount * avgMilkPerAnimal;
    const monthlyProduction = dailyProduction * 30;

    const dailyRevenue = dailyProduction * milkPrice;
    const monthlyRevenue = dailyRevenue * 30;

    // Estimate costs
    const breedInfo = LIVESTOCK_BREEDS[animalType] || LIVESTOCK_BREEDS['Cow'];
    const feedCostPerAnimal = 150; // Average Rs 150 per day
    const feedCost = animalCount * feedCostPerAnimal * 30;
    const otherCosts = animalCount * 500; // Misc costs

    const profit = monthlyRevenue - feedCost - otherCosts;

    res.json({
      success: true,
      animalType,
      animalCount,
      dailyProduction: `${dailyProduction} liters`,
      monthlyProduction: `${monthlyProduction} liters`,
      dailyRevenue: `Rs ${Math.round(dailyRevenue)}`,
      monthlyRevenue: `Rs ${Math.round(monthlyRevenue)}`,
      feedCost: `Rs ${feedCost}`,
      otherCosts: `Rs ${otherCosts}`,
      monthlyProfit: `Rs ${Math.round(profit)}`,
      profitPerAnimal: `Rs ${Math.round(profit / animalCount)}`
    });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

router.post('/livestock/feed-planner', (req, res) => {
  const { animalType, animalCount, milkProduction } = req.body;

  try {
    const breedInfo = LIVESTOCK_BREEDS[animalType] || LIVESTOCK_BREEDS['Cow'];
    const feedRequired = breedInfo.feedRequired;

    res.json({
      success: true,
      animalType,
      animalCount,
      feedRequiredPerAnimal: feedRequired,
      recommendations: {
        greenFodder: 'Maize, Berseem, Lucerne, Napier grass',
        concentrate: 'Cattle feed, Oil cakes, Mineral mixture',
        water: '40-80 liters per animal per day'
      },
      feedSchedule: [
        { time: '6:00 AM', feed: 'Green fodder + concentrate' },
        { time: '12:00 PM', feed: 'Green fodder' },
        { time: '6:00 PM', feed: 'Green fodder + concentrate + mineral mix' }
      ]
    });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

router.post('/livestock/health-assistant', (req, res) => {
  const { symptoms, animalType } = req.body;

  try {
    const symptomList = symptoms.toLowerCase();
    const possibleDiseases = [];

    for (const [disease, info] of Object.entries(LIVESTOCK_DISEASES)) {
      const matchCount = info.symptoms.filter(s =>
        symptomList.includes(s.toLowerCase())
      ).length;

      if (matchCount > 0) {
        possibleDiseases.push({
          disease,
          confidence: Math.round((matchCount / info.symptoms.length) * 100),
          ...info
        });
      }
    }

    possibleDiseases.sort((a, b) => b.confidence - a.confidence);

    res.json({
      success: true,
      animalType,
      possibleDiseases: possibleDiseases.slice(0, 3),
      urgency: possibleDiseases[0]?.confidence > 70 ? 'High - Consult vet immediately' : 'Medium - Monitor and consult vet',
      generalAdvice: 'Isolate sick animal, ensure clean water, maintain hygiene'
    });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// 4. Financial Planning

router.post('/financial/income-expense-tracker', (req, res) => {
  const { monthlyIncome, expenses } = req.body;

  try {
    const totalExpenses = Object.values(expenses).reduce((sum, val) => sum + parseFloat(val), 0);
    const savings = monthlyIncome - totalExpenses;
    const savingsPercent = (savings / monthlyIncome) * 100;

    const expenseBreakdown = Object.entries(expenses).map(([category, amount]) => ({
      category,
      amount,
      percentage: ((amount / totalExpenses) * 100).toFixed(1)
    }));

    const suggestions = [];
    if (savingsPercent < 20) {
      suggestions.push('Try to save at least 20% of your income');
      suggestions.push('Review and reduce discretionary expenses');
    }
    if (expenses.food > monthlyIncome * 0.5) {
      suggestions.push('Food expenses are high. Consider kitchen gardening to reduce costs.');
    }

    res.json({
      success: true,
      monthlyIncome,
      totalExpenses,
      savings,
      savingsPercent: savingsPercent.toFixed(1),
      expenseBreakdown,
      suggestions,
      financialHealth: savingsPercent > 20 ? 'Good' : savingsPercent > 10 ? 'Fair' : 'Needs Improvement'
    });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// 5. Women Market Link

router.get('/women-market/products', (req, res) => {
  try {
    res.json({
      success: true,
      categories: [
        {
          name: 'Eggs',
          buyerTypes: ['Local shops', 'Restaurants', 'Wholesale markets'],
          avgPrice: 'Rs 5-7 per egg',
          tips: 'Clean eggs sell better. Pack in trays of 30.'
        },
        {
          name: 'Vegetables',
          buyerTypes: ['Local vendors', 'Organic stores', 'Direct consumers'],
          avgPrice: 'Rs 20-60 per kg',
          tips: 'Fresh morning harvest fetches best price. Bundle leafy vegetables.'
        },
        {
          name: 'Milk',
          buyerTypes: ['Dairy cooperatives', 'Local consumers', 'Sweet shops'],
          avgPrice: 'Rs 35-50 per liter',
          tips: 'Maintain hygiene. Morning and evening collection. Buffalo milk premium pricing.'
        },
        {
          name: 'Homemade Products',
          buyerTypes: ['Organic stores', 'Online platforms', 'Local markets'],
          items: ['Pickles', 'Papad', 'Masala powders', 'Jaggery'],
          tips: 'Packaging matters. Get FSSAI license for better reach.'
        }
      ],
      onlinePlatforms: [
        'WhatsApp Business',
        'Facebook Marketplace',
        'Local organic groups',
        'Women SHG networks'
      ]
    });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

module.exports = router;
