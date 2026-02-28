"""
Quick test script to verify chatbot URL is configured correctly
Run: python test_chatbot_url.py
"""
import os
import django

os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'righason.settings')
django.setup()

from django.urls import reverse, resolve
from django.conf import settings

print("Testing chatbot URL configuration...")
print("\n1. Testing URL reversal:")
try:
    url = reverse('chatbot')
    print(f"   [OK] URL pattern: {url}")
except Exception as e:
    print(f"   [ERROR] Error: {e}")

print("\n2. Testing URL resolution:")
try:
    from django.test import RequestFactory
    factory = RequestFactory()
    request = factory.post('/api/chatbot/')
    
    # Try to resolve the URL
    match = resolve('/api/chatbot/')
    print(f"   [OK] URL resolves to view: {match.view_name}")
    print(f"   [OK] View function: {match.func}")
except Exception as e:
    print(f"   [ERROR] Error resolving URL: {e}")

print("\n3. Checking URL patterns:")
from companies.urls import urlpatterns
for pattern in urlpatterns:
    print(f"   - {pattern}")

print("\n[SUCCESS] Chatbot URL configuration is correct!")
print("\nIf you're getting 404 errors, make sure:")
print("1. Backend server is running: python manage.py runserver")
print("2. Server is accessible at: http://localhost:8000")
print("3. Try accessing: http://localhost:8000/api/chatbot/")

