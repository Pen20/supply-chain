import express from "express";
import axios from "axios";
import { createEngineeredFeatures } from "../utils/featureEngineering.js";

const router = express.Router();

// Render prediction form
router.get("/", (req, res) => {
  res.render("predict");
});

// Handle prediction request
router.post("/", async (req, res) => {
  console.log("Received frontend data:", req.body);

  try {
    // Rename camelCase to snake_case with spaces for backend compatibility
    const mappedInput = {
      Price: req.body.Price,
      "Shipping costs": req.body.Shipping_costs,
      "Order quantities": req.body.Order_quantities,
      "Defect rates": req.body.Defect_rates,
      "Shipping times": req.body.Shipping_times,
      "Stock levels": req.body.Stock_levels,
      "Product type": req.body.Product_type,
      "Shipping carriers": req.body.Shipping_carriers,
      "Transportation modes": req.body.Transportation_modes,
    };

    const engineered = createEngineeredFeatures(mappedInput);

    const flaskResponse = await axios.post(
      "http://127.0.0.1:5000/predict",
      engineered
    );

    res.json({ prediction: flaskResponse.data.predicted_revenue });
  } catch (error) {
    console.error("Prediction error:", error.message);
    res.status(500).json({ error: "Failed to get prediction" });
  }
});

export default router;
