from django.contrib import admin
from .models import Category, Business, SavedBusiness, Prediction, Recommendation, Analytics

@admin.register(Category)
class CategoryAdmin(admin.ModelAdmin):
    list_display = ('id', 'name')

@admin.register(Business)
class BusinessAdmin(admin.ModelAdmin):
    list_display = ('id', 'name', 'category', 'estimated_investment', 'demand_score', 'profit_score')
    list_filter = ('category',)
    search_fields = ('name', 'description')

@admin.register(SavedBusiness)
class SavedBusinessAdmin(admin.ModelAdmin):
    list_display = ('id', 'user', 'business', 'created_at')

@admin.register(Prediction)
class PredictionAdmin(admin.ModelAdmin):
    list_display = ('id', 'user', 'business', 'city', 'predicted_cost')

@admin.register(Recommendation)
class RecommendationAdmin(admin.ModelAdmin):
    list_display = ('id', 'user', 'recommended_business', 'match_score')

@admin.register(Analytics)
class AnalyticsAdmin(admin.ModelAdmin):
    list_display = ('id', 'business', 'year', 'month', 'search_volume')
