# Images Folder - Organization Guide

This folder is for organizing images before uploading them to the website.

## Folder Structure

```
images/
├── hero/                    # Hero section background images
├── companies/               # Company images
│   └── logos/              # Company logos
└── README.md               # This file
```

## Image Specifications

### Hero Images
- **Location**: `images/hero/`
- **Recommended Size**: 1920x1080 pixels (Full HD)
- **Format**: JPG, PNG, or WebP
- **Usage**: Auto-scrolling background images in hero section
- **Naming**: Use descriptive names like `hero-1.jpg`, `hero-2.jpg`, etc.

### Company Images
- **Location**: `images/companies/`
- **Recommended Size**: 1200x800 pixels or larger
- **Format**: JPG, PNG, or WebP
- **Usage**: Full-width images on individual company pages
- **Naming**: Match company names or slugs, e.g., `righason-beef-industry.jpg`

### Company Logos
- **Location**: `images/companies/logos/`
- **Recommended Size**: 300x300 pixels (square) or 400x200 pixels (rectangular)
- **Format**: PNG with transparent background (preferred) or JPG
- **Usage**: Logo display on company cards and detail pages
- **Naming**: Match company names, e.g., `righason-beef-industry-logo.png`

## Upload Process

After organizing your images here:

1. **Hero Images**:
   - Upload through admin: http://localhost:8000/admin/companies/heroimage/add/
   - Or copy directly to: `backend/media/hero/`

2. **Company Images**:
   - Upload through admin: http://localhost:8000/admin/companies/company/
   - Edit each company and upload image
   - Or copy directly to: `backend/media/companies/`

3. **Company Logos**:
   - Upload through admin: http://localhost:8000/admin/companies/company/
   - Edit each company and upload logo
   - Or copy directly to: `backend/media/companies/logos/`

## Notes

- Keep original high-resolution images here
- Compressed versions will be used on the website
- Always maintain backup copies
- Use descriptive filenames for easy identification

