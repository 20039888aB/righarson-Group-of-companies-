# Setup Verification Guide

This guide helps you verify that both frontend and backend are working correctly.

## Backend Verification

### 1. Install Dependencies

```powershell
cd "D:\righason group of companies\backend"
.\venv\Scripts\Activate.ps1
python -m pip install -r requirements.txt --timeout 300
```

### 2. Run Setup

```powershell
# Run migrations
python manage.py makemigrations
python manage.py migrate

# Populate data (creates 33 companies)
python manage.py populate_data

# Create superuser (optional)
python manage.py createsuperuser

# Verify setup
python verify_setup.py
```

### 3. Start Backend Server

```powershell
python manage.py runserver
```

Backend should be available at:
- API: http://localhost:8000/api/
- Admin: http://localhost:8000/admin/ (with Jazzmin theme)

### 4. Test API Endpoints

Open in browser or use curl:

- `http://localhost:8000/api/categories/` - Should return categories
- `http://localhost:8000/api/companies/` - Should return companies
- `http://localhost:8000/api/hero-images/` - Should return hero images (may be empty)

## Frontend Verification

### 1. Install Dependencies

```powershell
cd "D:\righason group of companies\frontend"
npm install
```

### 2. Start Frontend Server

```powershell
npm run dev
```

Frontend should be available at: http://localhost:5173

### 3. Test Frontend

1. Open http://localhost:5173 in browser
2. You should see:
   - Hero section with auto-scrolling (if hero images exist)
   - Navigation bar
   - Companies section with all 33 companies organized by category
   - Footer

3. Test functionality:
   - Click on any company card - should navigate to company detail page
   - Check that animations work on hover
   - Check that glow effects appear on hover
   - Verify responsive design (resize browser)

## Integration Testing

### 1. Check API Connection

1. Start backend: `python manage.py runserver`
2. Start frontend: `npm run dev`
3. Open browser console (F12)
4. Check for any API errors in console

### 2. Test Data Flow

1. Go to http://localhost:8000/admin/
2. Add a hero image through admin
3. Refresh frontend - hero section should update
4. Add a company image through admin
5. Refresh frontend - company page should show image

## Common Issues

### Backend Issues

**Issue**: `ModuleNotFoundError: No module named 'django'`
- **Solution**: Make sure virtual environment is activated and Django is installed

**Issue**: `ImportError: cannot import name 'jazzmin'`
- **Solution**: Install Jazzmin: `pip install django-jazzmin==2.6.0`

**Issue**: `No such table: companies_company`
- **Solution**: Run migrations: `python manage.py migrate`

### Frontend Issues

**Issue**: `Cannot GET /api/categories/`
- **Solution**: Make sure backend is running on port 8000

**Issue**: `CORS error`
- **Solution**: Check that `CORS_ALLOW_ALL_ORIGINS = True` in settings.py (for development)

**Issue**: Images not loading
- **Solution**: Check image URLs in API response, ensure MEDIA_URL is correct

### Integration Issues

**Issue**: Frontend shows empty companies
- **Solution**: Run `python manage.py populate_data` to create companies

**Issue**: Hero section shows placeholder
- **Solution**: Add hero images through admin panel at http://localhost:8000/admin/companies/heroimage/

## Quick Checklist

- [ ] Backend dependencies installed
- [ ] Migrations run successfully
- [ ] Data populated (33 companies created)
- [ ] Backend server running on port 8000
- [ ] Admin panel accessible with Jazzmin theme
- [ ] Frontend dependencies installed
- [ ] Frontend server running on port 5173
- [ ] Frontend loads without errors
- [ ] Companies display correctly
- [ ] Navigation works
- [ ] Company detail pages work
- [ ] Animations work
- [ ] No console errors

## Next Steps After Verification

1. Add hero images through admin
2. Upload company images and logos
3. Customize company descriptions
4. Test all features thoroughly
5. Deploy to production (update CORS and security settings)

