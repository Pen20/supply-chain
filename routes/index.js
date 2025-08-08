import express from "express";
const router = express.Router();

router.get("/", (req, res) => {
  res.render("index"); // renders views/index.ejs
});

export default router;
