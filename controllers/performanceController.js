import fs from "fs/promises";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

export async function getPerformanceData() {
  const filePath = path.join(__dirname, "../data/supplyChainData.json");
  const jsonData = await fs.readFile(filePath, "utf-8");
  const data = JSON.parse(jsonData);

  // Extract defect rates per SKU
  return data.map((item) => ({
    SKU: item.SKU,
    defectRate: item["Defect rates"],
  }));
}
