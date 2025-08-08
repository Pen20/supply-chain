import express from "express";
import { getSupplierData } from "../controllers/supplierController.js";

const router = express.Router();

router.get("/", async (req, res) => {
  const { labels, volumes, costs } = await getSupplierData();
  res.render("suppliers", { labels, volumes, costs });
});

export default router;
