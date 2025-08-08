import fs from "fs/promises";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

export async function getProductScatterData() {
  const filePath = path.join(__dirname, "../data/supplyChainData.json");
  const raw = await fs.readFile(filePath, "utf-8");
  const json = JSON.parse(raw);

  // Format data grouped by product type
  const grouped = {};

  json.forEach((item) => {
    const type = item["Product type"];
    if (!grouped[type]) grouped[type] = [];
    grouped[type].push({
      x: item["Price"],
      y: item["Revenue generated"],
      sold: item["Number of products sold"],
    });
  });

  return grouped;
}
