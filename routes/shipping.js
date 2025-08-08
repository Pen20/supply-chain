import express from "express";
import { getShippingData } from "../controllers/shippingController.js";

const router = express.Router();

router.get("/", async (req, res) => {
  const location = req.query.location || null;
  const { labels, values } = await getShippingData(location);
  res.render("shipping", { labels, values, selectedLocation: location });
});

export default router;
