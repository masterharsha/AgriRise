# Image Replacement Guide for Krishi Shakti

## Overview
This guide explains how to replace the placeholder SVG images with the actual images provided by the user.

## Current Status
✅ All HTML files updated to use new image names
✅ All CSS files updated with blur effects
✅ Placeholder SVG images created
⏳ **Actual JPG/PNG images need to be added**

## Quick Steps to Replace Images

### Option 1: Simple Replacement (Keep SVG format)
If you want to keep using SVG format, simply replace the SVG files in `public/images/` with the actual images:
- `logo.svg` → Replace with actual logo
- `farmer-smiling.svg` → Replace with actual farmer photo
- `old-male-farmer.svg` → Replace with actual old farmer photo
- `woman-farmer.svg` → Replace with actual woman farmer photo

### Option 2: Use JPG/PNG format (Recommended for photos)
1. Save the actual images with these exact names in `public/images/`:
   - `logo.png` (for logo - PNG recommended for transparency)
   - `farmer-smiling.jpg` (for main farmer photo)
   - `old-male-farmer.jpg` (for Krishi Mitra mode)
   - `woman-farmer.jpg` (for Nari Shakti mode)

2. Update file extensions in the following files:

**In `public/index.html`:**
- Replace `images/logo.svg` with `images/logo.png` (2 occurrences)
- Replace `images/farmer-smiling.svg` with `images/farmer-smiling.jpg` (3 occurrences)
- Replace `images/old-male-farmer.svg` with `images/old-male-farmer.jpg` (1 occurrence)
- Replace `images/woman-farmer.svg` with `images/woman-farmer.jpg` (1 occurrence)

**In `public/css/style.css`:**
- Replace `url('../images/farmer-smiling.svg')` with `url('../images/farmer-smiling.jpg')` (1 occurrence)

## Automated Replacement Script

A script has been provided to make this easier. Follow these steps:

1. Place your 4 actual images in the `public/images/` directory with these names:
   - logo.png
   - farmer-smiling.jpg
   - old-male-farmer.jpg
   - woman-farmer.jpg

2. Run the replacement script:
   ```bash
   python3 update_image_extensions.py
   ```

This will automatically update all HTML and CSS files to use the correct file extensions.

## Image Specifications

### 1. logo.png
- **Type**: PNG (with transparency)
- **Size**: 300x300px minimum
- **Content**: Krishi Shakti logo with sun and green leaves

### 2. farmer-smiling.jpg
- **Type**: JPG
- **Size**: 1920x1080px recommended
- **Content**: Farmer smiling with teeth open in a green field
- **Usage**: Main backgrounds (will be auto-blurred)

### 3. old-male-farmer.jpg
- **Type**: JPG
- **Size**: 800x600px minimum
- **Content**: Old male farmer smiling in green field
- **Usage**: Krishi Mitra mode card

### 4. woman-farmer.jpg
- **Type**: JPG
- **Size**: 800x600px minimum
- **Content**: Woman farmer smiling holding crops
- **Usage**: Nari Shakti mode card

## Testing

After replacing the images:
1. Open `public/index.html` in a web browser
2. Check that:
   - Logo appears in navbar and main screen
   - Background images show correctly
   - Mode selection cards show the correct farmer images
   - All blurred backgrounds are visible and text is readable

## Troubleshooting

**Images not showing:**
- Check file names match exactly (case-sensitive)
- Verify images are in `public/images/` directory
- Check browser console for 404 errors
- Clear browser cache and reload

**Images too bright/dark:**
- Adjust the blur and overlay settings in `public/css/style.css`
- Modify the `filter: blur()` values
- Adjust overlay opacity in `.overlay` class

**Logo too large/small:**
- Modify `.logo-img` and `.nav-logo-img` height values in CSS
- Current values: 60px and 30px respectively

## Next Steps

Once images are replaced:
1. Test the application thoroughly
2. Verify all pages display correctly
3. Check mobile responsiveness
4. Package the project for deployment
