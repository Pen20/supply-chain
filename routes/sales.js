import express from "express";
import { getSalesData } from "../controllers/salesController.js";

const router = express.Router();

router.get("/", async (req, res) => {
  const salesData = await getSalesData();

  const labels = Object.keys(salesData);
  const values = Object.values(salesData);

  res.render("sales", { labels, values });
});

export default router;
