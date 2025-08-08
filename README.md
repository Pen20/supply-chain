# 📊 Supply Chain Dashboard

Welcome to the **Supply Chain Dashboard** – a full-stack interactive platform designed to visualize, manage, and predict supply chain metrics in a fashion and beauty startup context.

![Dashboard Screenshot](image_record/supplychaindashboard.png) <!-- Optional image -->

---

## 🎥 Demo

[Click here to Watch](image_record/ScreenRecording.mov)

---

## 🚀 Project Overview

This dashboard provides real-time visualization of critical logistics data, including:

- 🧺 **Inventory**
- 💰 **Sales**
- 🚚 **Shipping**
- 🏭 **Suppliers**
- ⚙️ **Performance**
- 📦 **Defect Rates**
- 👥 **Customers**
- 📈 **Product Type by Price**
- 🔮 **Revenue Prediction (ML Model)**

All data are sourced from a fashion/beauty supply chain dataset (originally from Kaggle), enriched with calculated insights like cost-to-price ratios and defect-adjusted demand.

---

## 🧠 Machine Learning Model Integration

We evaluated multiple models:

- ✅ Linear Regression (Final Pick)
- 🌲 Random Forest Regressor
- 📈 XGBoost Regressor

The best-performing model was deployed using:

- **Python (Flask)** – API serving predictions
- **Node.js (Express)** – Frontend + dashboard
- **Axios** – Handles prediction requests

You can test revenue predictions interactively in the dashboard.

---

## 📁 Project Structure

supply-chain-dashboard/
├── app.js
├── routes/
│ ├── index.js
│ ├── inventory.js
│ ├── sales.js
│ ├── shipping.js
│ ├── suppliers.js
│ ├── performance.js
│ ├── defects.js
│ ├── customers.js
│ ├── productType.js
│ └── predict.js
├── views/
│ ├── index.ejs
│ ├── predict.ejs
│ └── other views...
│
├── utils/
│ └── featureEngineering.js
├── ml-model-api/
│ ├── ml_api.py
│ └── linear_revenue_model.pkl
├── package.json
└── README.md

---

## 🛠 Tech Stack

- **Frontend:** HTML5, CSS3, EJS, Chart.js
- **Backend:** Node.js, Express.js
- **ML API:** Python, Flask, scikit-learn
- **Communication:** Axios, Fetch API

## 📦 Setup Instructions

### 1. Clone the repo

```bash
git clone https://github.com/yourusername/supply-chain-dashboard.git
cd supply-chain-dashboard

### 2. Install Node dependencies
npm install

### 3.Setup Python environment
cd ml-model-api
python -m venv venv
source venv/bin/activate  # macOS/Linux
venv\Scripts\activate     # Windows
pip install -r requirements.txt
python ml_api.py

### 3. Run the Node server
npm run dev

✨ Features
Interactive data visualization

Dynamic chart updates

Revenue prediction using ML model

Easy UI navigation with back buttons

Custom feature engineering logic


🧑‍💻 Author
Your Dogbalou Motognon  – https://github.com/pen20 | https://www.linkedin.com/in/motognon-wastalas-dogbalou/
```

📝 License
MIT License
