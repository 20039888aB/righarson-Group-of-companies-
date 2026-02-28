# Image Setup Script for Righason Group
# This script copies images to the correct locations

Write-Host "Setting up images for Righason Group..." -ForegroundColor Cyan

# Create frontend public folders
Write-Host "`nCreating frontend public folders..." -ForegroundColor Yellow
if (!(Test-Path "frontend\public")) { New-Item -ItemType Directory -Path "frontend\public" | Out-Null }
if (!(Test-Path "frontend\public\images")) { New-Item -ItemType Directory -Path "frontend\public\images" | Out-Null }
if (!(Test-Path "frontend\public\images\companies")) { New-Item -ItemType Directory -Path "frontend\public\images\companies" | Out-Null }
if (!(Test-Path "frontend\public\images\companies\logos")) { New-Item -ItemType Directory -Path "frontend\public\images\companies\logos" | Out-Null }

# Copy logo
Write-Host "`nCopying logo..." -ForegroundColor Yellow
if (Test-Path "images\companies\logos\RIGHASON Group Logo Design.png") {
    Copy-Item "images\companies\logos\RIGHASON Group Logo Design.png" "frontend\public\images\companies\logos\" -Force
    Write-Host "[OK] Logo copied to public folder!" -ForegroundColor Green
} else {
    Write-Host "[WARNING] Logo file not found!" -ForegroundColor Red
}

# Create backend media folders
Write-Host "`nCreating backend media folders..." -ForegroundColor Yellow
if (!(Test-Path "backend\media")) { New-Item -ItemType Directory -Path "backend\media" | Out-Null }
if (!(Test-Path "backend\media\hero")) { New-Item -ItemType Directory -Path "backend\media\hero" | Out-Null }
if (!(Test-Path "backend\media\categories")) { New-Item -ItemType Directory -Path "backend\media\categories" | Out-Null }
if (!(Test-Path "backend\media\companies")) { New-Item -ItemType Directory -Path "backend\media\companies" | Out-Null }
if (!(Test-Path "backend\media\companies\logos")) { New-Item -ItemType Directory -Path "backend\media\companies\logos" | Out-Null }

# Copy background images to hero folder (optional - you'll upload through admin)
Write-Host "`nBackground images available in: images\companies\" -ForegroundColor Cyan
Write-Host "Available images:" -ForegroundColor Yellow
Get-ChildItem "images\companies\*.jpg" -ErrorAction SilentlyContinue | ForEach-Object { Write-Host "  - $($_.Name)" }
Get-ChildItem "images\companies\*.jpeg" -ErrorAction SilentlyContinue | ForEach-Object { Write-Host "  - $($_.Name)" }

Write-Host "`n[SUCCESS] Image setup complete!" -ForegroundColor Green
Write-Host "`nNext steps:" -ForegroundColor Cyan
Write-Host "1. Logo is now in the navbar and footer" -ForegroundColor White
Write-Host "2. To add hero images, go to: http://localhost:8000/admin/companies/heroimage/" -ForegroundColor White
Write-Host "3. To add category backgrounds, edit categories in: http://localhost:8000/admin/companies/category/" -ForegroundColor White
Write-Host "4. Copy background images from images\companies\ to backend\media\hero\ if you want to upload them" -ForegroundColor White

