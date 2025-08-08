from flask import Flask, request, jsonify
from flask_cors import CORS  # 🚀 Add this line
import joblib
import pandas as pd

# Load the trained model
model = joblib.load("linear_revenue_model.pkl")

# Create Flask app
app = Flask(__name__)
CORS(app)  # 🚀 Enable CORS for all routes

@app.route('/predict', methods=['POST'])
def predict():
    try:
        input_data = request.get_json()
        df = pd.DataFrame([input_data])  # Wrap single dict into DataFrame
        prediction = model.predict(df)[0]
        return jsonify({'predicted_revenue': prediction})
    except Exception as e:
        return jsonify({'error': str(e)}), 500

if __name__ == '__main__':
    app.run(debug=True, port=5000)
