#!/usr/bin/env python
"""
Verification script to check if Django backend is set up correctly
"""
import os
import sys
import django

# Setup Django
os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'righason.settings')
django.setup()

from companies.models import Category, Company, HeroImage
from django.contrib.auth.models import User

def verify_setup():
    """Verify that all components are set up correctly"""
    errors = []
    warnings = []
    
    print("=" * 60)
    print("RIGHASON BACKEND VERIFICATION")
    print("=" * 60)
    
    # Check models
    print("\n1. Checking Models...")
    try:
        category_count = Category.objects.count()
        company_count = Company.objects.count()
        hero_count = HeroImage.objects.count()
        
        print(f"   [OK] Categories: {category_count}")
        print(f"   [OK] Companies: {company_count}")
        print(f"   [OK] Hero Images: {hero_count}")
        
        if category_count == 0:
            warnings.append("No categories found. Run: python manage.py populate_data")
        if company_count == 0:
            warnings.append("No companies found. Run: python manage.py populate_data")
        if hero_count == 0:
            warnings.append("No hero images found. Add images through admin panel.")
    except Exception as e:
        errors.append(f"Error checking models: {e}")
    
    # Check users
    print("\n2. Checking Users...")
    try:
        user_count = User.objects.count()
        print(f"   [OK] Users: {user_count}")
        
        if user_count == 0:
            warnings.append("No admin user found. Create one with: python manage.py createsuperuser")
    except Exception as e:
        errors.append(f"Error checking users: {e}")
    
    # Check installed apps
    print("\n3. Checking Installed Apps...")
    try:
        from django.conf import settings
        required_apps = ['jazzmin', 'rest_framework', 'corsheaders', 'companies']
        
        for app in required_apps:
            if app in settings.INSTALLED_APPS:
                print(f"   [OK] {app} is installed")
            else:
                errors.append(f"{app} is not in INSTALLED_APPS")
    except Exception as e:
        errors.append(f"Error checking apps: {e}")
    
    # Check settings
    print("\n4. Checking Settings...")
    try:
        from django.conf import settings
        
        # Check CORS
        if hasattr(settings, 'CORS_ALLOW_ALL_ORIGINS'):
            print(f"   [OK] CORS configured (Allow all: {settings.CORS_ALLOW_ALL_ORIGINS})")
        else:
            warnings.append("CORS settings not found")
        
        # Check Jazzmin
        if hasattr(settings, 'JAZZMIN_SETTINGS'):
            print(f"   [OK] Jazzmin configured")
        else:
            errors.append("Jazzmin settings not found")
        
        # Check Media/Static
        if hasattr(settings, 'MEDIA_ROOT') and hasattr(settings, 'MEDIA_URL'):
            print(f"   [OK] Media files configured")
            if not os.path.exists(settings.MEDIA_ROOT):
                warnings.append(f"Media directory does not exist: {settings.MEDIA_ROOT}")
        else:
            warnings.append("Media files not configured")
    except Exception as e:
        errors.append(f"Error checking settings: {e}")
    
    # Summary
    print("\n" + "=" * 60)
    print("SUMMARY")
    print("=" * 60)
    
    if errors:
        print(f"\n[ERROR] ERRORS ({len(errors)}):")
        for error in errors:
            print(f"   - {error}")
    
    if warnings:
        print(f"\n[WARNING] WARNINGS ({len(warnings)}):")
        for warning in warnings:
            print(f"   - {warning}")
    
    if not errors and not warnings:
        print("\n[SUCCESS] All checks passed! Backend is ready.")
    elif not errors:
        print("\n[SUCCESS] Setup is complete, but please review warnings above.")
    else:
        print("\n[ERROR] Please fix the errors above before proceeding.")
        sys.exit(1)
    
    print("\n" + "=" * 60)

if __name__ == '__main__':
    verify_setup()

