from django.urls import path, include
from rest_framework.routers import DefaultRouter
from .views import CategoryViewSet, CompanyViewSet, HeroImageViewSet, chatbot_view

router = DefaultRouter()
router.register(r'categories', CategoryViewSet)
router.register(r'companies', CompanyViewSet)
router.register(r'hero-images', HeroImageViewSet)

urlpatterns = [
    # Chatbot endpoint must come before router to avoid conflicts
    path('chatbot/', chatbot_view, name='chatbot'),
    path('', include(router.urls)),
]

