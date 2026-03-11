#!/usr/bin/env python3
"""
Automated script to update image file extensions from SVG to PNG/JPG
Run this after placing the actual images in public/images/ directory
"""

import os
import sys

def replace_in_file(filepath, replacements):
    """Replace multiple strings in a file"""
    try:
        with open(filepath, 'r', encoding='utf-8') as f:
            content = f.read()

        original_content = content
        for old, new in replacements:
            content = content.replace(old, new)

        if content != original_content:
            with open(filepath, 'w', encoding='utf-8') as f:
                f.write(content)
            return True
        return False
    except Exception as e:
        print(f"Error processing {filepath}: {e}")
        return False

def check_images_exist():
    """Check if the actual image files exist"""
    required_images = [
        'public/images/logo.png',
        'public/images/farmer-smiling.jpg',
        'public/images/old-male-farmer.jpg',
        'public/images/woman-farmer.jpg'
    ]

    missing = []
    for img in required_images:
        if not os.path.exists(img):
            missing.append(img)

    return missing

def main():
    print("Krishi Shakti Image Extension Updater")
    print("=" * 50)

    # Check if images exist
    print("\nChecking for actual image files...")
    missing = check_images_exist()

    if missing:
        print("\n⚠️  WARNING: The following image files are missing:")
        for img in missing:
            print(f"   - {img}")
        print("\nPlease add these files before running this script.")
        response = input("\nDo you want to continue anyway? (y/n): ")
        if response.lower() != 'y':
            print("Aborted.")
            sys.exit(1)
    else:
        print("✓ All image files found!")

    # Define replacements for index.html
    html_replacements = [
        ('images/logo.svg', 'images/logo.png'),
        ('images/farmer-smiling.svg', 'images/farmer-smiling.jpg'),
        ('images/old-male-farmer.svg', 'images/old-male-farmer.jpg'),
        ('images/woman-farmer.svg', 'images/woman-farmer.jpg'),
    ]

    # Define replacements for CSS
    css_replacements = [
        ("url('../images/farmer-smiling.svg')", "url('../images/farmer-smiling.jpg')"),
    ]

    print("\nUpdating files...")

    # Update index.html
    if replace_in_file('public/index.html', html_replacements):
        print("✓ Updated public/index.html")
    else:
        print("ℹ public/index.html - no changes needed")

    # Update features.html (if it has any image references)
    if os.path.exists('public/features.html'):
        if replace_in_file('public/features.html', html_replacements):
            print("✓ Updated public/features.html")
        else:
            print("ℹ public/features.html - no changes needed")

    # Update style.css
    if replace_in_file('public/css/style.css', css_replacements):
        print("✓ Updated public/css/style.css")
    else:
        print("ℹ public/css/style.css - no changes needed")

    print("\n" + "=" * 50)
    print("✓ Image extension update completed!")
    print("\nNext steps:")
    print("1. Open public/index.html in a browser to test")
    print("2. Verify all images display correctly")
    print("3. Check that backgrounds are properly blurred")
    print("4. Test on different screen sizes")

if __name__ == '__main__':
    main()
