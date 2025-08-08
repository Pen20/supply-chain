import express from "express";
import path from "path";
import { fileURLToPath } from "url";

// Route files
import indexRoutes from "./routes/index.js";
import inventoryRoutes from "./routes/inventory.js";
import salesRoutes from "./routes/sales.js";
import performanceRoutes from "./routes/performance.js";
import shippingRoutes from "./routes/shipping.js";
import supplierRoutes from "./routes/suppliers.js";
import customerRoutes from "./routes/customers.js";
import defectRoutes from "./routes/defects.js";
import productTypeRoutes from "./routes/productType.js";
import predictRoutes from "./routes/predict.js";

const app = express();
const port = 3000;

// Middleware to parse JSON
app.use(express.json());

// Resolve __dirname
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Set view engine and static folder
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));
app.use(express.static(path.join(__dirname, "public")));

// 🚀 Routes
app.use("/", indexRoutes); // Redirects to dashboard or overview
app.use("/api/inventory", inventoryRoutes);
app.use("/api/sales", salesRoutes);
app.use("/api/performance", performanceRoutes);
app.use("/api/shipping", shippingRoutes);
app.use("/api/suppliers", supplierRoutes);
app.use("/api/customers", customerRoutes);
app.use("/api/defects", defectRoutes);
app.use("/api/product-type", productTypeRoutes);
app.use("/api/predict", predictRoutes); // API route
app.use("/predict", predictRoutes); // UI route

// 🧭 Overview route
app.get("/overview", (req, res) => {
  res.render("overview"); // Make sure views/overview.ejs exists
});

// Start server
app.listen(port, () => {
  console.log(`🚀 Server is running at http://localhost:${port}`);
});
