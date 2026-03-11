# Image Replacement Instructions

This document explains which images need to be placed in this directory for the Krishi Shakti application.

## Required Images

### 1. logo.png
- **Description**: Krishi Shakti logo with sun and green leaves
- **Usage**:
  - Main welcome screen logo
  - Navigation bar logo
  - Dashboard navigation
- **Specifications**:
  - Format: PNG with transparency
  - Recommended size: 300x300px or higher
  - Should include the agricultural sun and leaves design

### 2. farmer-smiling.jpg
- **Description**: Farmer smiling with teeth open in a green field
- **Usage**:
  - Welcome screen background
  - Voice mode page background (blurred)
  - Language selection background (blurred)
  - Login page background (blurred)
- **Specifications**:
  - Format: JPG
  - Recommended size: 1920x1080px or higher
  - High quality image showing a happy farmer in a green agricultural setting

### 3. old-male-farmer.jpg
- **Description**: Old male farmer smiling in a green field
- **Usage**:
  - Krishi Mitra mode selection card
- **Specifications**:
  - Format: JPG
  - Recommended size: 800x600px or higher
  - Should show an elderly male farmer with traditional attire in a farm setting

### 4. woman-farmer.jpg
- **Description**: Woman farmer smiling while holding crops
- **Usage**:
  - Nari Shakti mode selection card
- **Specifications**:
  - Format: JPG
  - Recommended size: 800x600px or higher
  - Should show a woman farmer smiling and holding harvested crops

## Image Placement

Simply place the four images with the exact filenames above into this directory:
`/public/images/`

## Current Status

The HTML and CSS files have been updated to reference these new images. The application will display these images once they are placed in this directory with the correct filenames.

## Blur Effects

The following images will automatically have blur effects applied via CSS:
- farmer-smiling.jpg (when used as background)
- Voice mode background
- Language selection background
- Login page background

The mode selection images (old-male-farmer.jpg and woman-farmer.jpg) will NOT be blurred to ensure clear visibility of the farmers.
