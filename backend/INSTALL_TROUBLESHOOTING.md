# Installation Troubleshooting Guide

If you're experiencing timeout issues when installing Python packages, try these solutions:

## Solution 1: Upgrade pip (RECOMMENDED)

The pip version you have is very old (21.2.4). Upgrade it first:

```powershell
cd "D:\righason group of companies\backend"
.\venv\Scripts\python.exe -m pip install --upgrade pip --timeout 300
```

Then install requirements:
```powershell
.\venv\Scripts\python.exe -m pip install -r requirements.txt --timeout 300
```

## Solution 2: Increase Timeout Settings

Install with increased timeout:
```powershell
.\venv\Scripts\pip install -r requirements.txt --timeout 300 --default-timeout 300
```

## Solution 3: Install Packages Individually

If bulk installation fails, install packages one at a time:

```powershell
.\venv\Scripts\pip install Django==4.2.7 --timeout 300
.\venv\Scripts\pip install djangorestframework==3.14.0 --timeout 300
.\venv\Scripts\pip install django-cors-headers==4.3.1 --timeout 300
.\venv\Scripts\pip install Pillow==10.1.0 --timeout 300
.\venv\Scripts\pip install python-decouple==3.8 --timeout 300
```

## Solution 4: Use Alternative Index (if PyPI is blocked)

If you're behind a firewall or in a restricted network, try using a different index:

```powershell
.\venv\Scripts\pip install -r requirements.txt -i https://pypi.org/simple --timeout 300
```

Or use Tsinghua mirror (China):
```powershell
.\venv\Scripts\pip install -r requirements.txt -i https://pypi.tuna.tsinghua.edu.cn/simple --timeout 300
```

## Solution 5: Install Without Version Pins (Fastest)

If you just need to get it working, install latest versions:

```powershell
.\venv\Scripts\pip install Django djangorestframework django-cors-headers Pillow python-decouple --timeout 300
```

## Solution 6: Check Network/Proxy Settings

If you're on a corporate network, you may need to configure proxy:

```powershell
$env:HTTP_PROXY = "http://proxy.example.com:8080"
$env:HTTPS_PROXY = "http://proxy.example.com:8080"
.\venv\Scripts\pip install -r requirements.txt --timeout 300
```

## After Successful Installation

Once packages are installed, continue with setup:

```powershell
# Run migrations
python manage.py makemigrations
python manage.py migrate

# Populate data
python manage.py populate_data

# Run server
python manage.py runserver
```

## Quick Install Script

Here's a complete script that handles timeouts better:

```powershell
cd "D:\righason group of companies\backend"

# Activate virtual environment
.\venv\Scripts\Activate.ps1

# Upgrade pip
python -m pip install --upgrade pip --timeout 300

# Install requirements with retries
$packages = @(
    "Django==4.2.7",
    "djangorestframework==3.14.0",
    "django-cors-headers==4.3.1",
    "Pillow==10.1.0",
    "python-decouple==3.8"
)

foreach ($package in $packages) {
    Write-Host "Installing $package..."
    pip install $package --timeout 300 --retries 5
    if ($LASTEXITCODE -ne 0) {
        Write-Host "Failed to install $package. Retrying with longer timeout..."
        pip install $package --timeout 600 --retries 3
    }
}

# Run migrations
python manage.py makemigrations
python manage.py migrate

# Populate data
python manage.py populate_data
```

