# Category Migration Instructions

The Category model has been updated with:
- `slug` field (for URLs)
- `image` field (for background images)

## To apply these changes:

1. **Run migrations:**
   ```powershell
   cd "D:\righason group of companies\backend"
   .\venv\Scripts\Activate.ps1
   python manage.py makemigrations
   python manage.py migrate
   ```

2. **Update existing categories:**
   ```powershell
   python manage.py populate_data
   ```
   This will add slugs to existing categories.

3. **Add category images:**
   - Go to http://localhost:8000/admin/companies/category/
   - Edit each category
   - Upload a background image
   - Images will be saved to `backend/media/categories/`

## What's New:

- **Category Cards on Home Page**: Beautiful cards showing each category with company preview
- **Category Pages**: Dedicated page for each category showing all companies
- **Background Images**: Each category can have its own background image
- **Better Organization**: Home page is now cleaner with category cards

