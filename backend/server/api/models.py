from django.db import models
from django.conf import settings

class Category(models.Model):
    name = models.CharField(max_length=100)
    description = models.TextField(blank=True, null=True)
    
    def __str__(self):
        return self.name

class Business(models.Model):
    name = models.CharField(max_length=200)
    category = models.ForeignKey(Category, on_delete=models.CASCADE, related_name="businesses")
    description = models.TextField()
    estimated_investment = models.DecimalField(max_digits=12, decimal_places=2)
    demand_score = models.IntegerField(help_text="1 to 100")
    profit_score = models.IntegerField(help_text="1 to 100")
    growth_percentage = models.DecimalField(max_digits=5, decimal_places=2)
    image_url = models.URLField(blank=True, null=True)
    created_at = models.DateTimeField(auto_now_add=True)
    
    def __str__(self):
        return self.name

class Prediction(models.Model):
    user = models.ForeignKey(settings.AUTH_USER_MODEL, on_delete=models.CASCADE, related_name="predictions")
    business = models.ForeignKey(Business, on_delete=models.CASCADE)
    city = models.CharField(max_length=100)
    land_size = models.DecimalField(max_digits=10, decimal_places=2, help_text="in sq ft")
    employee_count = models.IntegerField()
    machinery_level = models.CharField(max_length=50) # Low, Medium, High
    marketing_budget = models.DecimalField(max_digits=10, decimal_places=2)
    predicted_cost = models.DecimalField(max_digits=12, decimal_places=2)
    predicted_monthly_expenses = models.DecimalField(max_digits=12, decimal_places=2)
    predicted_monthly_revenue = models.DecimalField(max_digits=12, decimal_places=2)
    break_even_months = models.IntegerField()
    created_at = models.DateTimeField(auto_now_add=True)

class SavedBusiness(models.Model):
    user = models.ForeignKey(settings.AUTH_USER_MODEL, on_delete=models.CASCADE, related_name="saved_businesses")
    business = models.ForeignKey(Business, on_delete=models.CASCADE)
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        unique_together = ('user', 'business')

class Recommendation(models.Model):
    user = models.ForeignKey(settings.AUTH_USER_MODEL, on_delete=models.CASCADE, related_name="recommendations")
    budget = models.DecimalField(max_digits=12, decimal_places=2)
    interests = models.TextField()
    skills = models.TextField()
    risk_tolerance = models.CharField(max_length=50)
    recommended_business = models.ForeignKey(Business, on_delete=models.CASCADE)
    match_score = models.IntegerField()
    created_at = models.DateTimeField(auto_now_add=True)

class Analytics(models.Model):
    business = models.ForeignKey(Business, on_delete=models.CASCADE, related_name="analytics")
    year = models.IntegerField()
    month = models.IntegerField()
    search_volume = models.IntegerField()
    average_profit_margin = models.DecimalField(max_digits=5, decimal_places=2)
    created_at = models.DateTimeField(auto_now_add=True)
