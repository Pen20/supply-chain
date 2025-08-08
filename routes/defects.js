import express from "express";
import { getDefectData } from "../controllers/defectController.js";

const router = express.Router();

router.get("/", async (req, res) => {
  const { labels, values } = await getDefectData();
  res.render("defects", { labels, values });
});

export default router;
