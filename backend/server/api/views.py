from rest_framework import viewsets, permissions, status
from rest_framework.response import Response
from rest_framework.decorators import action
from .models import Category, Business, Prediction, SavedBusiness, Recommendation, Analytics
from .serializers import (CategorySerializer, BusinessSerializer, PredictionSerializer, 
                          SavedBusinessSerializer, RecommendationSerializer, AnalyticsSerializer)
import random

class CategoryViewSet(viewsets.ModelViewSet):
    queryset = Category.objects.all()
    serializer_class = CategorySerializer
    permission_classes = [permissions.IsAuthenticatedOrReadOnly]

class BusinessViewSet(viewsets.ModelViewSet):
    queryset = Business.objects.all()
    serializer_class = BusinessSerializer
    permission_classes = [permissions.IsAuthenticatedOrReadOnly]

    @action(detail=False, methods=['get'])
    def trending(self, request):
        trending_businesses = Business.objects.filter(demand_score__gte=80).order_by('-growth_percentage')[:5]
        serializer = self.get_serializer(trending_businesses, many=True)
        return Response(serializer.data)

class PredictionViewSet(viewsets.ModelViewSet):
    serializer_class = PredictionSerializer
    permission_classes = [permissions.IsAuthenticated]

    def get_queryset(self):
        return Prediction.objects.filter(user=self.request.user)

    def perform_create(self, serializer):
        # Mock ML prediction logic here
        predicted_cost = random.randint(50000, 500000)
        predicted_monthly_expenses = predicted_cost * 0.1
        predicted_monthly_revenue = predicted_cost * 0.15
        break_even_months = random.randint(6, 24)
        
        serializer.save(
            user=self.request.user,
            predicted_cost=predicted_cost,
            predicted_monthly_expenses=predicted_monthly_expenses,
            predicted_monthly_revenue=predicted_monthly_revenue,
            break_even_months=break_even_months
        )

class SavedBusinessViewSet(viewsets.ModelViewSet):
    serializer_class = SavedBusinessSerializer
    permission_classes = [permissions.IsAuthenticated]

    def get_queryset(self):
        return SavedBusiness.objects.filter(user=self.request.user)

    def perform_create(self, serializer):
        serializer.save(user=self.request.user)

class RecommendationViewSet(viewsets.ModelViewSet):
    serializer_class = RecommendationSerializer
    permission_classes = [permissions.IsAuthenticated]

    def get_queryset(self):
        return Recommendation.objects.filter(user=self.request.user)

    def perform_create(self, serializer):
        # Mock ML Recommendation logic
        businesses = Business.objects.all()
        if businesses.exists():
            recommended_business = random.choice(businesses)
            match_score = random.randint(70, 99)
        else:
            recommended_business = None
            match_score = 0
            
        serializer.save(
            user=self.request.user,
            recommended_business=recommended_business,
            match_score=match_score
        )

class AnalyticsViewSet(viewsets.ReadOnlyModelViewSet):
    queryset = Analytics.objects.all()
    serializer_class = AnalyticsSerializer
    permission_classes = [permissions.IsAuthenticatedOrReadOnly]
