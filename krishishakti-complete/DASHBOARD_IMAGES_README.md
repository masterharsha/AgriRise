# Dashboard UI Images

This update includes professional dashboard feature images for both **Krishi Shakti** and **Nari Shakti** modes.

## Images Added

All images are located in `public/images/dashboard/`:

### 1. **Crop Recommendation** (`crop-recommendation.jpg`)
- Green farm field with crop rows
- Represents AI-guided crop selection

### 2. **Smart Irrigation** (`smart-irrigation.jpg`)
- Drip irrigation system with water droplets
- Represents IoT-based water management

### 3. **Fertilizer Guide** (`fertilizer-guide.jpg`)
- NPK fertilizer bags (Nitrogen, Phosphate, Potash)
- Represents personalized fertilizer recommendations

### 4. **Pest Detection** (`pest-detection.jpg`)
- Leaf with pest damage and bugs
- Represents camera-based pest identification

### 5. **Market Prices** (`market-prices.jpg`)
- Indian mandi market scene with stalls
- Represents real-time market price information

### 6. **Government Schemes** (`government-schemes.jpg`)
- Parliament building with Indian flag
- Represents government subsidies and schemes

### 7. **Profit Calculator** (`profit-calculator.jpg`)
- Calculator with money/rupee notes
- Represents earnings estimation tool

### 8. **Contact Dealers** (`contact-dealers.jpg`)
- Phone icon in green circle
- Represents direct market access and dealer contacts

### 9. **Financial Planning** (`financial-planning.jpg`)
- Smiling woman farmer in field (Nari Shakti feature)
- Represents income & savings tracker for women farmers

## What Changed

### HTML Updates (`index.html`)
- Replaced emoji icons with real images
- Changed from `<div class="feature-icon">` to `<div class="feature-image">`
- Added proper alt text for accessibility

### CSS Updates (`css/style.css`)
- Added `.feature-image` class with 180px height
- Images now cover the full width of feature cards
- Added hover zoom effect on images
- Updated padding for feature card text content

## Image Specifications

- **Format**: JPEG
- **Dimensions**: 400×300px
- **Quality**: 95% (optimized for web)
- **Total Size**: ~140KB for all 9 images

## Usage in Both Modes

All images work for both:
- **Krishi Mitra**: Complete farming assistance
- **Nari Shakti**: Women empowerment in agriculture

The "Financial Planning" image is specifically styled for the Nari Shakti mode.

## Future Customization

To replace any image:
1. Create/download a new image (recommended: 400×300px)
2. Save it as JPEG in `public/images/dashboard/`
3. Update the filename in `index.html` if different
4. Clear browser cache to see changes

## Generated Using

Images were generated using the `create_dashboard_images.py` Python script with PIL (Pillow) library.
