import express from "express";
import { getPerformanceData } from "../controllers/performanceController.js";

const router = express.Router();

router.get("/", async (req, res) => {
  const performanceData = await getPerformanceData();

  const labels = performanceData.map((item) => item.SKU);
  const values = performanceData.map((item) => item.defectRate);

  res.render("performance", { labels, values });
});

export default router;
