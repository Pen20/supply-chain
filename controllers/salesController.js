import fs from "fs/promises";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

export async function getSalesData() {
  const filePath = path.join(__dirname, "../data/supplyChainData.json");
  const jsonData = await fs.readFile(filePath, "utf-8");
  const data = JSON.parse(jsonData);

  // Aggregate total revenue by product type
  const revenueByProductType = {};

  data.forEach((item) => {
    const type = item["Product type"];
    const revenue = item["Revenue generated"];

    if (!revenueByProductType[type]) {
      revenueByProductType[type] = 0;
    }

    revenueByProductType[type] += revenue;
  });

  return revenueByProductType;
}
