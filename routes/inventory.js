import express from "express";
import { getInventoryData } from "../controllers/inventoryController.js";

const router = express.Router();

router.get("/", async (req, res) => {
  const data = await getInventoryData();
  res.render("inventory", { data });
});

export default router;
