# Righason Group of Companies - Website

A modern, animated website for Righason Group of Companies featuring 33 companies across multiple industries. Built with Django REST API backend and React frontend with Framer Motion animations.

## Features

- 🎨 **Modern Design**: Beautiful UI with color scheme matching the Righason logo (Black, Gold, White) enhanced with Blue/Cyan and Pink accents
- 🎬 **Amazing Animations**: Smooth animations throughout using Framer Motion
- 🖼️ **Auto-Scrolling Hero**: Hero section with automatic background image scrolling with zoom-in effects
- ✨ **Glow Effects**: Pink and cyan glow effects on hover for interactive elements
- 📱 **Responsive Design**: Fully responsive layout for all devices
- 🏢 **33 Companies**: All companies organized by categories
- 🎯 **Individual Pages**: Each company has its own dedicated page with images

## Tech Stack

### Backend
- Django 4.2.7
- Django REST Framework
- Django Jazzmin (Modern Admin Theme)
- SQLite (development)
- Django CORS Headers

### Frontend
- React 18
- Vite
- Tailwind CSS
- Framer Motion
- React Router
- Axios

## Project Structure

```
.
├── backend/                 # Django backend
│   ├── righason/           # Main project settings
│   ├── companies/          # Companies app
│   │   ├── models.py      # Category, Company, HeroImage models
│   │   ├── views.py       # API views
│   │   ├── serializers.py # DRF serializers
│   │   └── management/    # Management commands
│   └── requirements.txt   # Python dependencies
│
└── frontend/              # React frontend
    ├── src/
    │   ├── components/    # React components
    │   │   ├── Navbar.jsx
    │   │   ├── Hero.jsx
    │   │   └── Footer.jsx
    │   ├── pages/         # Page components
    │   │   ├── Home.jsx
    │   │   └── CompanyDetail.jsx
    │   └── App.jsx
    └── package.json
```

## Setup Instructions

### Backend Setup

1. **Navigate to backend directory:**
   ```bash
   cd backend
   ```

2. **Create a virtual environment (recommended):**
   ```bash
   python -m venv venv
   source venv/bin/activate  # On Windows: venv\Scripts\activate
   ```

3. **Install dependencies:**
   ```bash
   pip install -r requirements.txt
   ```

4. **Run migrations:**
   ```bash
   python manage.py migrate
   ```

5. **Create superuser (optional):**
   ```bash
   python manage.py createsuperuser
   ```

6. **Populate initial data:**
   ```bash
   python manage.py populate_data
   ```

7. **Verify setup (optional):**
   ```bash
   python verify_setup.py
   ```

8. **Run development server:**
   ```bash
   python manage.py runserver
   ```

   Backend will run on `http://localhost:8000`
   - API: `http://localhost:8000/api/`
   - Admin (Jazzmin): `http://localhost:8000/admin/`

### Frontend Setup

1. **Navigate to frontend directory:**
   ```bash
   cd frontend
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Run development server:**
   ```bash
   npm run dev
   ```

   Frontend will run on `http://localhost:5173`

## Adding Images

### Hero Images

1. Add images to `backend/media/hero/`
2. Use Django admin at `http://localhost:8000/admin/` to add HeroImage entries
3. Or upload images programmatically through the API

### Company Images

1. Add company images to `backend/media/companies/`
2. Add company logos to `backend/media/companies/logos/`
3. Update company records through Django admin or API

## API Endpoints

- `GET /api/categories/` - List all categories
- `GET /api/categories/{id}/` - Get category details
- `GET /api/categories/{id}/companies/` - Get companies in a category
- `GET /api/companies/` - List all companies
- `GET /api/companies/{slug}/` - Get company details by slug
- `GET /api/hero-images/` - List all hero images

## Color Scheme

- **Primary**: Black (#000000), Gold (#D4AF37), White (#FFFFFF)
- **Accent**: Blue (#3B82F6), Sky Blue (#0EA5E9), Cyan (#06B6D4)
- **Effect**: Pink (#EC4899) with glow effects

## Development Notes

- The backend CORS is configured to allow requests from the frontend development server
- Media files are served in development mode
- For production, configure proper static file serving and update CORS settings

## License

© 2024 Righason Group of Companies. All rights reserved.

