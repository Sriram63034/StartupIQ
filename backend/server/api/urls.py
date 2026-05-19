from django.urls import path, include
from rest_framework.routers import DefaultRouter
from .views import (CategoryViewSet, BusinessViewSet, PredictionViewSet, 
                    SavedBusinessViewSet, RecommendationViewSet, AnalyticsViewSet)

router = DefaultRouter()
router.register(r'categories', CategoryViewSet)
router.register(r'businesses', BusinessViewSet)
router.register(r'predictions', PredictionViewSet, basename='prediction')
router.register(r'saved-businesses', SavedBusinessViewSet, basename='savedbusiness')
router.register(r'recommendations', RecommendationViewSet, basename='recommendation')
router.register(r'analytics', AnalyticsViewSet)

urlpatterns = [
    path('', include(router.urls)),
]
