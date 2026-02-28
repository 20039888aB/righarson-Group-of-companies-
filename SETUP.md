# Quick Setup Guide

## Prerequisites

- Python 3.8 or higher
- Node.js 16 or higher
- npm or yarn

## Step-by-Step Setup

### 1. Backend Setup (Django)

```bash
# Navigate to backend directory
cd backend

# Create virtual environment (recommended)
python -m venv venv

# Activate virtual environment
# Windows:
venv\Scripts\activate
# Mac/Linux:
source venv/bin/activate

# Install dependencies
pip install -r requirements.txt

# Run migrations
python manage.py migrate

# Populate initial data (creates 33 companies)
python manage.py populate_data

# Create superuser (optional, for admin access)
python manage.py createsuperuser

# Run development server
python manage.py runserver
```

Backend will be available at: `http://localhost:8000`
Admin panel: `http://localhost:8000/admin`

### 2. Frontend Setup (React)

Open a new terminal window:

```bash
# Navigate to frontend directory
cd frontend

# Install dependencies
npm install

# Run development server
npm run dev
```

Frontend will be available at: `http://localhost:5173`

## Adding Images

### Hero Images

1. Place images in `backend/media/hero/`
2. Go to `http://localhost:8000/admin/companies/heroimage/add/`
3. Add title and select image
4. Images will auto-scroll in the hero section

### Company Images

1. Place company images in `backend/media/companies/`
2. Place company logos in `backend/media/companies/logos/`
3. Update companies through admin panel or API
4. Each company page will display its own image

## API Endpoints

Once backend is running, test the API:

- `http://localhost:8000/api/categories/` - All categories
- `http://localhost:8000/api/companies/` - All companies
- `http://localhost:8000/api/hero-images/` - Hero images

## Troubleshooting

### Backend Issues

- Make sure port 8000 is not in use
- Check virtual environment is activated
- Ensure all migrations are run: `python manage.py migrate`
- Check database exists: `backend/db.sqlite3`

### Frontend Issues

- Make sure backend is running on port 8000
- Clear node_modules and reinstall: `rm -rf node_modules && npm install`
- Check browser console for API errors
- Ensure CORS is configured in Django settings

### Image Issues

- Make sure `backend/media` folder exists
- Check image permissions
- Verify image URLs in API responses

## Next Steps

1. Add hero images through admin panel
2. Upload company images and logos
3. Customize company descriptions
4. Deploy to production

