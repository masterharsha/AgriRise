// Soil to Crop Mapping Database
const SOIL_CROP_MAPPING = {
  'alluvial': {
    name: 'Alluvial Soil',
    crops: ['Rice', 'Wheat', 'Sugarcane', 'Jute', 'Maize', 'Vegetables'],
    characteristics: 'Rich in minerals, highly fertile, ideal for irrigation',
    states: ['Punjab', 'Uttar Pradesh', 'Bihar', 'West Bengal']
  },
  'black': {
    name: 'Black Soil (Regur)',
    crops: ['Cotton', 'Soybean', 'Ragi', 'Jowar', 'Sunflower', 'Chilli'],
    characteristics: 'Rich in iron, lime, calcium, high water retention',
    states: ['Maharashtra', 'Gujarat', 'Madhya Pradesh', 'Karnataka']
  },
  'red': {
    name: 'Red Soil',
    crops: ['Groundnut', 'Millet', 'Ragi', 'Tobacco', 'Pulses', 'Potato'],
    characteristics: 'Iron-rich, good drainage, requires fertilizers',
    states: ['Tamil Nadu', 'Karnataka', 'Andhra Pradesh', 'Odisha']
  },
  'laterite': {
    name: 'Laterite Soil',
    crops: ['Cashew', 'Tea', 'Coffee', 'Rubber', 'Tapioca', 'Coconut'],
    characteristics: 'Iron and aluminum rich, acidic, low fertility',
    states: ['Kerala', 'Karnataka', 'Tamil Nadu', 'Assam']
  },
  'desert': {
    name: 'Desert/Arid Soil',
    crops: ['Bajra', 'Barley', 'Pulses', 'Mustard'],
    characteristics: 'Sandy, low moisture, requires irrigation',
    states: ['Rajasthan', 'Gujarat', 'Haryana']
  },
  'forest': {
    name: 'Forest/Mountain Soil',
    crops: ['Tea', 'Coffee', 'Cardamom', 'Spices', 'Fruits'],
    characteristics: 'Organic-rich, acidic, slopes',
    states: ['Himachal Pradesh', 'Uttarakhand', 'Kerala', 'Karnataka']
  },
  'peaty': {
    name: 'Peaty/Marshy Soil',
    crops: ['Rice', 'Jute', 'Hemp'],
    characteristics: 'High organic matter, waterlogged',
    states: ['Kerala', 'West Bengal', 'Odisha', 'Tamil Nadu']
  },
  'saline': {
    name: 'Saline/Alkaline Soil',
    crops: ['Barley', 'Sugar beet', 'Cotton', 'Wheat (salt-tolerant varieties)'],
    characteristics: 'High salt content, requires reclamation',
    states: ['Punjab', 'Haryana', 'Uttar Pradesh', 'Gujarat']
  },
  'sandy_loam': {
    name: 'Sandy Loam Soil',
    crops: ['Ragi', 'Groundnut', 'Vegetables', 'Melons'],
    characteristics: 'Good drainage, moderate fertility',
    states: ['Karnataka', 'Tamil Nadu', 'Andhra Pradesh']
  }
};

// NPK Requirements by Crop and Soil
const NPK_DATABASE = {
  'Rice': {
    alluvial: { n: 120, p: 60, k: 40, timing: 'Split: 50% basal, 25% tillering, 25% panicle' },
    black: { n: 100, p: 50, k: 50, timing: 'Split: 50% basal, 30% tillering, 20% panicle' },
    peaty: { n: 80, p: 40, k: 40, timing: 'Split: 40% basal, 30% tillering, 30% panicle' }
  },
  'Wheat': {
    alluvial: { n: 120, p: 60, k: 40, timing: 'Split: 50% basal, 50% crown root stage' },
    black: { n: 100, p: 50, k: 50, timing: 'Split: 50% basal, 50% tillering' },
    saline: { n: 100, p: 60, k: 60, timing: 'Split: 60% basal, 40% crown root stage' }
  },
  'Cotton': {
    black: { n: 120, p: 60, k: 60, timing: 'Split: 50% basal, 25% squaring, 25% flowering' },
    red: { n: 100, p: 50, k: 50, timing: 'Split: 50% basal, 30% squaring, 20% flowering' },
    saline: { n: 80, p: 40, k: 40, timing: 'Split: 50% basal, 50% squaring' }
  },
  'Sugarcane': {
    alluvial: { n: 150, p: 60, k: 60, timing: 'Split: 50% planting, 25% tillering, 25% grand growth' },
    black: { n: 120, p: 50, k: 50, timing: 'Split: 40% planting, 30% tillering, 30% grand growth' }
  },
  'Groundnut': {
    red: { n: 20, p: 40, k: 60, timing: 'All at sowing (legume, fixes nitrogen)' },
    sandy_loam: { n: 25, p: 50, k: 75, timing: 'All at sowing + foliar spray' }
  },
  'Soybean': {
    black: { n: 30, p: 60, k: 40, timing: 'All at sowing (legume, fixes nitrogen)' },
    red: { n: 25, p: 50, k: 50, timing: 'All at sowing + foliar spray' }
  },
  'Ragi': {
    red: { n: 50, p: 40, k: 25, timing: 'Split: 50% basal, 50% tillering' },
    black: { n: 40, p: 30, k: 20, timing: 'Split: 50% basal, 50% tillering' },
    sandy_loam: { n: 60, p: 50, k: 30, timing: 'Split: 50% basal, 50% tillering' }
  },
  'Bajra': {
    desert: { n: 60, p: 30, k: 30, timing: 'Split: 50% basal, 50% 30 days after sowing' }
  },
  'Barley': {
    desert: { n: 60, p: 30, k: 30, timing: 'Split: 50% basal, 50% tillering' },
    saline: { n: 80, p: 40, k: 40, timing: 'Split: 60% basal, 40% tillering' }
  },
  'Tea': {
    laterite: { n: 100, p: 40, k: 40, timing: 'Split: 3-4 times during growing season' },
    forest: { n: 80, p: 30, k: 30, timing: 'Split: 3 times during growing season' }
  },
  'Coffee': {
    laterite: { n: 100, p: 20, k: 60, timing: 'Split: After monsoon + flowering' },
    forest: { n: 80, p: 20, k: 50, timing: 'Split: After monsoon + flowering' }
  },
  'Cashew': {
    laterite: { n: 500, p: 250, k: 250, timing: 'Split: 3 doses per tree per year', unit: 'g/tree' }
  },
  'Jute': {
    alluvial: { n: 60, p: 30, k: 30, timing: 'All at basal' },
    peaty: { n: 40, p: 20, k: 20, timing: 'All at basal' }
  },
  'Cardamom': {
    forest: { n: 75, p: 75, k: 150, timing: 'Split: 3 doses during growing season' }
  },
  'Maize': {
    alluvial: { n: 120, p: 60, k: 40, timing: 'Split: 50% basal, 50% knee-high stage' }
  },
  'Jowar': {
    black: { n: 80, p: 40, k: 40, timing: 'Split: 50% basal, 50% 30 days after sowing' }
  },
  'Sunflower': {
    black: { n: 60, p: 60, k: 60, timing: 'Split: 50% basal, 50% flowering' }
  },
  'Chilli': {
    black: { n: 100, p: 50, k: 50, timing: 'Split: 50% basal, 25% flowering, 25% fruiting' }
  },
  'Tobacco': {
    red: { n: 60, p: 30, k: 60, timing: 'Split: 50% basal, 50% 30 days after transplanting' }
  },
  'Pulses': {
    red: { n: 20, p: 40, k: 20, timing: 'All at sowing (legumes fix nitrogen)' },
    desert: { n: 20, p: 40, k: 20, timing: 'All at sowing' }
  },
  'Potato': {
    red: { n: 150, p: 100, k: 100, timing: 'Split: 50% basal, 50% earthing up' }
  },
  'Rubber': {
    laterite: { n: 100, p: 50, k: 150, timing: 'Split: 2-3 times per year' }
  },
  'Tapioca': {
    laterite: { n: 100, p: 50, k: 150, timing: 'Split: 50% basal, 50% 2 months after planting' }
  },
  'Coconut': {
    laterite: { n: 600, p: 300, k: 1200, timing: 'Split: 2 times per year', unit: 'g/tree' }
  },
  'Mustard': {
    desert: { n: 60, p: 30, k: 20, timing: 'Split: 50% basal, 50% flowering' }
  },
  'Sugar beet': {
    saline: { n: 100, p: 60, k: 100, timing: 'Split: 50% basal, 50% 30 days after sowing' }
  },
  'Hemp': {
    peaty: { n: 80, p: 40, k: 40, timing: 'Split: 50% basal, 50% 30 days after sowing' }
  },
  'Vegetables': {
    alluvial: { n: 100, p: 60, k: 60, timing: 'Split: 50% basal, 25% vegetative, 25% fruiting' },
    sandy_loam: { n: 120, p: 80, k: 80, timing: 'Split: 50% basal, 25% vegetative, 25% fruiting' }
  },
  'Melons': {
    sandy_loam: { n: 100, p: 50, k: 100, timing: 'Split: 50% basal, 50% vine stage' }
  },
  'Spices': {
    forest: { n: 80, p: 60, k: 100, timing: 'Split: 2-3 times during growing season' }
  },
  'Fruits': {
    forest: { n: 100, p: 50, k: 150, timing: 'Split: 2-3 times per year', unit: 'g/tree' }
  }
};

// Crop Information Database
const CROP_INFO = {
  'Rice': {
    image: '/images/crops/rice.jpg',
    season: ['Kharif', 'Rabi'],
    duration: '120-150 days',
    waterRequirement: 'High (1200-1500 mm)',
    yield: '2.5-5 tons/acre',
    marketPrice: '2000-2500/quintal'
  },
  'Wheat': {
    image: '/images/crops/wheat.jpg',
    season: ['Rabi'],
    duration: '120-150 days',
    waterRequirement: 'Medium (450-650 mm)',
    yield: '1.5-2.5 tons/acre',
    marketPrice: '2200-2600/quintal'
  },
  'Cotton': {
    image: '/images/crops/cotton.jpg',
    season: ['Kharif'],
    duration: '150-180 days',
    waterRequirement: 'Medium (600-800 mm)',
    yield: '8-12 quintals/acre',
    marketPrice: '6000-7500/quintal'
  },
  'Sugarcane': {
    image: '/images/crops/sugarcane.jpg',
    season: ['Year-round'],
    duration: '10-12 months',
    waterRequirement: 'Very High (1800-2200 mm)',
    yield: '30-40 tons/acre',
    marketPrice: '280-350/quintal'
  },
  'Groundnut': {
    image: '/images/crops/groundnut.jpg',
    season: ['Kharif', 'Summer'],
    duration: '100-130 days',
    waterRequirement: 'Medium (500-600 mm)',
    yield: '8-12 quintals/acre',
    marketPrice: '5500-6500/quintal'
  },
  'Soybean': {
    image: '/images/crops/soybean.jpg',
    season: ['Kharif'],
    duration: '90-110 days',
    waterRequirement: 'Medium (450-700 mm)',
    yield: '6-10 quintals/acre',
    marketPrice: '4000-4500/quintal'
  },
  'Tomato': {
    image: '/images/crops/tomato.jpg',
    season: ['Year-round'],
    duration: '70-90 days',
    waterRequirement: 'Medium (400-600 mm)',
    yield: '8-15 tons/acre',
    marketPrice: '1500-3000/quintal'
  }
};

function getCropsForSoil(soilType) {
  const soil = SOIL_CROP_MAPPING[soilType.toLowerCase().replace(' ', '_')];
  return soil ? soil.crops : [];
}

function getNPKRecommendation(crop, soilType) {
  const cropData = NPK_DATABASE[crop];
  if (!cropData) return null;

  const soilKey = soilType.toLowerCase().replace(' ', '_');
  return cropData[soilKey] || null;
}

function getCropInfo(crop) {
  return CROP_INFO[crop] || null;
}

module.exports = {
  SOIL_CROP_MAPPING,
  NPK_DATABASE,
  CROP_INFO,
  getCropsForSoil,
  getNPKRecommendation,
  getCropInfo
};
