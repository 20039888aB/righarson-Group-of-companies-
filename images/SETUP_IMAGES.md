# Image Setup Guide

## Logo Image
The logo is located at: `images/companies/logos/RIGHASON Group Logo Design.png`
- This is automatically used in the Navbar and Footer
- Make sure this file exists for the logo to display

## Background Images

### For Hero Section (Home Page Background)
Move these images to: `backend/media/hero/`

**Available background images:**
1. `AI Brain.jpeg` - Technology theme
2. `download (11).jpeg` - Generic background
3. `download (12).jpeg` - Generic background
4. `Internet Technology Blockchain Background Material Wallpaper Image For Free Download - Pngtree.jpeg` - Tech theme
5. `pexels-anniroenkae-2156881.jpg` - Professional photo
6. `pexels-optical-chemist-340351297-31314841.jpg` - Professional photo
7. `pexels-roacunha-2531709.jpg` - Professional photo

### Steps to Set Up Images:

1. **Copy images to Django media folder:**
   ```powershell
   # Create hero folder if it doesn't exist
   New-Item -ItemType Directory -Force -Path "backend\media\hero" | Out-Null
   
   # Copy hero images
   Copy-Item "images\companies\AI Brain.jpeg" "backend\media\hero\"
   Copy-Item "images\companies\pexels-*.jpg" "backend\media\hero\"
   # Copy other images as needed
   ```

2. **Upload through Admin Panel:**
   - Go to http://localhost:8000/admin/
   - Navigate to Companies > Hero Images
   - Click "Add Hero Image"
   - Upload images and set order numbers
   - Mark as "Active"

3. **For Category Backgrounds:**
   - Go to Companies > Categories
   - Edit each category
   - Upload a background image for that category
   - Images will be saved to `backend/media/categories/`

## Recommended Image Usage:

- **Hero Images**: Use 3-5 high-quality images for the rotating hero section
- **Category Images**: Assign 1 background image per category that matches the industry theme
- **Company Logos**: Upload company logos through Companies > Companies

## Quick Setup Script

Run this PowerShell script to copy images:

```powershell
# Create directories
New-Item -ItemType Directory -Force -Path "backend\media\hero" | Out-Null
New-Item -ItemType Directory -Force -Path "backend\media\categories" | Out-Null

# Copy hero images
Get-ChildItem "images\companies\*.jpg" | Copy-Item -Destination "backend\media\hero\"
Get-ChildItem "images\companies\*.jpeg" | Copy-Item -Destination "backend\media\hero\"

Write-Host "Images copied! Now upload them through the admin panel."
```

