import fs from "fs/promises";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

export async function getSupplierData() {
  const filePath = path.join(__dirname, "../data/supplyChainData.json");
  const jsonData = await fs.readFile(filePath, "utf-8");
  const data = JSON.parse(jsonData);

  const volumeMap = {};
  const costMap = {};

  data.forEach((item) => {
    const supplier = item["Supplier name"];
    const volume = item["Production volumes"];
    const cost = item["Manufacturing costs"];

    if (!volumeMap[supplier]) {
      volumeMap[supplier] = 0;
      costMap[supplier] = 0;
    }

    volumeMap[supplier] += volume;
    costMap[supplier] += cost;
  });

  const labels = Object.keys(volumeMap);
  const volumes = labels.map((label) => volumeMap[label]);
  const costs = labels.map((label) => parseFloat(costMap[label].toFixed(2)));

  return { labels, volumes, costs };
}
