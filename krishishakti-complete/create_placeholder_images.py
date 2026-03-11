#!/usr/bin/env python3
"""
Create placeholder SVG images for the Krishi Shakti application.
These are temporary placeholders. Replace them with the actual images.
"""

import os

# Create images directory if it doesn't exist
os.makedirs('public/images', exist_ok=True)

# Placeholder SVG for logo
logo_svg = '''<?xml version="1.0" encoding="UTF-8"?>
<svg width="300" height="300" xmlns="http://www.w3.org/2000/svg">
  <rect width="300" height="300" fill="#4CAF50"/>
  <circle cx="150" cy="100" r="40" fill="#FFC107"/>
  <path d="M 120 140 Q 150 120 180 140 L 170 180 Q 150 170 130 180 Z" fill="#8BC34A"/>
  <path d="M 140 140 Q 150 130 160 140 L 155 170 Q 150 165 145 170 Z" fill="#689F38"/>
  <text x="150" y="240" font-family="Arial, sans-serif" font-size="32" font-weight="bold" text-anchor="middle" fill="white">Krishi Shakti</text>
</svg>'''

# Placeholder SVG for farmer images
farmer_svg = '''<?xml version="1.0" encoding="UTF-8"?>
<svg width="1920" height="1080" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="greenGrad" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" style="stop-color:#8BC34A;stop-opacity:1" />
      <stop offset="100%" style="stop-color:#4CAF50;stop-opacity:1" />
    </linearGradient>
  </defs>
  <rect width="1920" height="1080" fill="url(#greenGrad)"/>
  <text x="960" y="540" font-family="Arial, sans-serif" font-size="64" font-weight="bold" text-anchor="middle" fill="white">Farmer in Green Field</text>
  <text x="960" y="620" font-family="Arial, sans-serif" font-size="32" text-anchor="middle" fill="white">Replace with actual image</text>
</svg>'''

# Placeholder SVG for old male farmer
old_farmer_svg = '''<?xml version="1.0" encoding="UTF-8"?>
<svg width="800" height="600" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="brownGrad" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" style="stop-color:#A1887F;stop-opacity:1" />
      <stop offset="100%" style="stop-color:#795548;stop-opacity:1" />
    </linearGradient>
  </defs>
  <rect width="800" height="600" fill="url(#brownGrad)"/>
  <text x="400" y="280" font-family="Arial, sans-serif" font-size="48" font-weight="bold" text-anchor="middle" fill="white">Krishi Mitra</text>
  <text x="400" y="340" font-family="Arial, sans-serif" font-size="24" text-anchor="middle" fill="white">Old Male Farmer</text>
  <text x="400" y="380" font-family="Arial, sans-serif" font-size="18" text-anchor="middle" fill="white">Replace with actual image</text>
</svg>'''

# Placeholder SVG for woman farmer
woman_farmer_svg = '''<?xml version="1.0" encoding="UTF-8"?>
<svg width="800" height="600" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="pinkGrad" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" style="stop-color:#F48FB1;stop-opacity:1" />
      <stop offset="100%" style="stop-color:#E91E63;stop-opacity:1" />
    </linearGradient>
  </defs>
  <rect width="800" height="600" fill="url(#pinkGrad)"/>
  <text x="400" y="280" font-family="Arial, sans-serif" font-size="48" font-weight="bold" text-anchor="middle" fill="white">Nari Shakti</text>
  <text x="400" y="340" font-family="Arial, sans-serif" font-size="24" text-anchor="middle" fill="white">Woman Farmer</text>
  <text x="400" y="380" font-family="Arial, sans-serif" font-size="18" text-anchor="middle" fill="white">Replace with actual image</text>
</svg>'''

# Write SVG files
with open('public/images/logo.svg', 'w') as f:
    f.write(logo_svg)
print("Created: public/images/logo.svg")

with open('public/images/farmer-smiling.svg', 'w') as f:
    f.write(farmer_svg)
print("Created: public/images/farmer-smiling.svg")

with open('public/images/old-male-farmer.svg', 'w') as f:
    f.write(old_farmer_svg)
print("Created: public/images/old-male-farmer.svg")

with open('public/images/woman-farmer.svg', 'w') as f:
    f.write(woman_farmer_svg)
print("Created: public/images/woman-farmer.svg")

print("\n✓ Placeholder SVG images created successfully!")
print("\nNOTE: These are temporary placeholders.")
print("Please replace them with the actual PNG/JPG images as described in IMAGE_INSTRUCTIONS.md")
