import express from "express";
import { getProductScatterData } from "../controllers/productTypeController.js";

const router = express.Router();

router.get("/", async (req, res) => {
  const groupedData = await getProductScatterData();
  res.render("productType", { groupedData });
});

export default router;
