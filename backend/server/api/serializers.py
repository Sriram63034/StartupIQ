from rest_framework import serializers
from .models import Category, Business, Prediction, SavedBusiness, Recommendation, Analytics

class CategorySerializer(serializers.ModelSerializer):
    class Meta:
        model = Category
        fields = '__all__'

class BusinessSerializer(serializers.ModelSerializer):
    category_name = serializers.ReadOnlyField(source='category.name')

    class Meta:
        model = Business
        fields = '__all__'

class PredictionSerializer(serializers.ModelSerializer):
    class Meta:
        model = Prediction
        fields = '__all__'
        read_only_fields = ('user', 'predicted_cost', 'predicted_monthly_expenses', 'predicted_monthly_revenue', 'break_even_months')

class SavedBusinessSerializer(serializers.ModelSerializer):
    business_details = BusinessSerializer(source='business', read_only=True)

    class Meta:
        model = SavedBusiness
        fields = '__all__'
        read_only_fields = ('user',)

class RecommendationSerializer(serializers.ModelSerializer):
    recommended_business_details = BusinessSerializer(source='recommended_business', read_only=True)

    class Meta:
        model = Recommendation
        fields = '__all__'
        read_only_fields = ('user', 'recommended_business', 'match_score')

class AnalyticsSerializer(serializers.ModelSerializer):
    class Meta:
        model = Analytics
        fields = '__all__'
