import express from "express";
import { getCustomerData } from "../controllers/customerController.js";

const router = express.Router();

router.get("/", async (req, res) => {
  const { labels, values } = await getCustomerData();
  res.render("customers", { labels, values });
});

export default router;
