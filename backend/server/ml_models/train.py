import pandas as pd
import numpy as np
from sklearn.linear_model import LinearRegression
from sklearn.ensemble import RandomForestRegressor
import joblib
import os

# Create dummy dataset for Startup Cost Prediction
def generate_cost_data(num_samples=1000):
    np.random.seed(42)
    data = {
        'land_size': np.random.randint(500, 5000, num_samples),
        'employee_count': np.random.randint(1, 50, num_samples),
        'machinery_level': np.random.choice([1, 2, 3], num_samples), # 1: Low, 2: Medium, 3: High
        'marketing_budget': np.random.randint(1000, 50000, num_samples),
    }
    df = pd.DataFrame(data)
    # Target variables (with some noise)
    df['startup_cost'] = (df['land_size'] * 100) + (df['employee_count'] * 5000) + (df['machinery_level'] * 20000) + df['marketing_budget'] + np.random.normal(0, 10000, num_samples)
    df['startup_cost'] = df['startup_cost'].apply(lambda x: max(10000, x))
    return df

def train_cost_model():
    df = generate_cost_data()
    X = df[['land_size', 'employee_count', 'machinery_level', 'marketing_budget']]
    y = df['startup_cost']
    
    model = RandomForestRegressor(n_estimators=100, random_state=42)
    model.fit(X, y)
    
    # Save model
    model_path = os.path.join(os.path.dirname(__file__), 'cost_predictor_model.joblib')
    joblib.dump(model, model_path)
    print(f"Model saved to {model_path}")

if __name__ == "__main__":
    train_cost_model()
