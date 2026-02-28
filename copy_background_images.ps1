# Copy Background Images to Django Media Folder
# This script copies your background images to the Django media folder
# You can then upload them through the admin panel

Write-Host "Copying background images for hero section..." -ForegroundColor Cyan

# Create hero folder
New-Item -ItemType Directory -Force -Path "backend\media\hero" | Out-Null

# Copy all background images
Write-Host "`nCopying images..." -ForegroundColor Yellow
$count = 0

# Copy JPG files
Get-ChildItem "images\companies\*.jpg" -ErrorAction SilentlyContinue | ForEach-Object {
    if ($_.Name -notmatch "logo" -and $_.Name -notmatch "Logo" -and $_.Name -notmatch "logos") {
        Copy-Item $_.FullName "backend\media\hero\$($_.Name)" -Force
        Write-Host "  [OK] Copied: $($_.Name)" -ForegroundColor Green
        $count++
    }
}

# Copy JPEG files
Get-ChildItem "images\companies\*.jpeg" -ErrorAction SilentlyContinue | ForEach-Object {
    if ($_.Name -notmatch "logo" -and $_.Name -notmatch "Logo" -and $_.Name -notmatch "logos") {
        Copy-Item $_.FullName "backend\media\hero\$($_.Name)" -Force
        Write-Host "  [OK] Copied: $($_.Name)" -ForegroundColor Green
        $count++
    }
}

Write-Host "`n[SUCCESS] Copied $count background images to backend\media\hero\" -ForegroundColor Green
Write-Host "`nNext steps:" -ForegroundColor Cyan
Write-Host "1. Go to: http://localhost:8000/admin/companies/heroimage/" -ForegroundColor White
Write-Host "2. Click 'Add Hero Image' for each image" -ForegroundColor White
Write-Host "3. Upload images from: backend\media\hero\" -ForegroundColor White
Write-Host "4. Set order numbers (1, 2, 3, etc.)" -ForegroundColor White
Write-Host "5. Mark as 'Active'" -ForegroundColor White

