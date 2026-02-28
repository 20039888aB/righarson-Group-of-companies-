# Quick Start Guide

## 🚀 Fast Setup (5 Minutes)

### Backend Setup

1. **Open PowerShell in backend folder:**
   ```powershell
   cd "D:\righason group of companies\backend"
   ```

2. **Activate virtual environment:**
   ```powershell
   .\venv\Scripts\Activate.ps1
   ```

3. **Install dependencies (or use the install script):**
   ```powershell
   # Option A: Use installation script
   .\install.ps1
   
   # Option B: Install manually
   python -m pip install -r requirements.txt --timeout 300
   python manage.py makemigrations
   python manage.py migrate
   python manage.py populate_data
   ```

4. **Create admin user:**
   ```powershell
   python manage.py createsuperuser
   ```

5. **Start server:**
   ```powershell
   python manage.py runserver
   ```

✅ Backend ready at: http://localhost:8000/admin/ (with Jazzmin theme)

### Frontend Setup

1. **Open new PowerShell in frontend folder:**
   ```powershell
   cd "D:\righason group of companies\frontend"
   ```

2. **Install dependencies:**
   ```powershell
   npm install
   ```

3. **Start dev server:**
   ```powershell
   npm run dev
   ```

✅ Frontend ready at: http://localhost:5173

## ✨ What's Included

- **33 Companies** organized by 14 categories
- **Modern Admin Panel** with Jazzmin theme
- **Beautiful Frontend** with animations
- **Auto-scrolling Hero** section
- **Individual Company Pages**
- **Glow Effects** and smooth animations

## 🎨 Admin Features (Jazzmin)

- Modern, clean interface
- Easy company management
- Hero image management
- Category organization
- Search functionality

## 📝 Next Steps

1. **Add Hero Images:**
   - Go to http://localhost:8000/admin/companies/heroimage/add/
   - Upload images for hero section

2. **Add Company Images:**
   - Go to http://localhost:8000/admin/companies/company/
   - Edit companies and upload images/logos

3. **Customize:**
   - Edit company descriptions
   - Reorder categories and companies
   - Add more hero images

## 🔍 Verification

Run the verification script to check everything:
```powershell
cd backend
python verify_setup.py
```

## 🆘 Troubleshooting

See `INSTALL_TROUBLESHOOTING.md` for installation issues.
See `VERIFICATION.md` for detailed verification steps.

