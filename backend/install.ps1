# Righason Backend Installation Script
# This script installs all Python dependencies with proper timeout settings

Write-Host "=== Righason Backend Installation ===" -ForegroundColor Cyan

# Check if virtual environment exists
if (-not (Test-Path "venv")) {
    Write-Host "Creating virtual environment..." -ForegroundColor Yellow
    python -m venv venv
}

# Activate virtual environment
Write-Host "Activating virtual environment..." -ForegroundColor Yellow
& .\venv\Scripts\Activate.ps1

# Upgrade pip first
Write-Host "`nUpgrading pip..." -ForegroundColor Yellow
python -m pip install --upgrade pip --timeout 300 --retries 3
if ($LASTEXITCODE -ne 0) {
    Write-Host "Warning: pip upgrade failed, continuing anyway..." -ForegroundColor Yellow
}

# Install packages individually with retries
Write-Host "`nInstalling packages..." -ForegroundColor Yellow

$packages = @(
    "Django==4.2.7",
    "djangorestframework==3.14.0",
    "django-cors-headers==4.3.1",
    "Pillow==10.1.0",
    "python-decouple==3.8",
    "django-jazzmin==2.6.0"
)

$failedPackages = @()

foreach ($package in $packages) {
    Write-Host "  Installing $package..." -ForegroundColor Gray
    python -m pip install $package --timeout 300 --retries 3 --no-cache-dir
    
    if ($LASTEXITCODE -ne 0) {
        Write-Host "  Failed to install $package. Retrying with longer timeout..." -ForegroundColor Yellow
        python -m pip install $package --timeout 600 --retries 2 --no-cache-dir
        
        if ($LASTEXITCODE -ne 0) {
            Write-Host "  ERROR: Could not install $package" -ForegroundColor Red
            $failedPackages += $package
        } else {
            Write-Host "  Successfully installed $package" -ForegroundColor Green
        }
    } else {
        Write-Host "  Successfully installed $package" -ForegroundColor Green
    }
}

if ($failedPackages.Count -gt 0) {
    Write-Host "`n⚠️  Some packages failed to install:" -ForegroundColor Red
    foreach ($pkg in $failedPackages) {
        Write-Host "  - $pkg" -ForegroundColor Red
    }
    Write-Host "`nPlease check your internet connection and try again." -ForegroundColor Yellow
    exit 1
}

# Run migrations
Write-Host "`nRunning migrations..." -ForegroundColor Yellow
python manage.py makemigrations
if ($LASTEXITCODE -ne 0) {
    Write-Host "Migration creation failed. This might be normal if migrations already exist." -ForegroundColor Yellow
}

python manage.py migrate
if ($LASTEXITCODE -ne 0) {
    Write-Host "Migration failed!" -ForegroundColor Red
    exit 1
}

# Populate data
Write-Host "`nPopulating initial data..." -ForegroundColor Yellow
python manage.py populate_data
if ($LASTEXITCODE -ne 0) {
    Write-Host "Data population failed!" -ForegroundColor Red
    exit 1
}

Write-Host "`n✅ Installation complete!" -ForegroundColor Green
Write-Host "`nNext steps:" -ForegroundColor Cyan
Write-Host "  1. Create superuser: python manage.py createsuperuser" -ForegroundColor White
Write-Host "  2. Run server: python manage.py runserver" -ForegroundColor White
Write-Host "  3. Access admin: http://localhost:8000/admin/" -ForegroundColor White

