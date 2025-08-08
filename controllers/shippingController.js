import fs from "fs/promises";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

export async function getShippingData(locationFilter = null) {
  const filePath = path.join(__dirname, "../data/supplyChainData.json");
  const jsonData = await fs.readFile(filePath, "utf-8");
  const data = JSON.parse(jsonData);

  const costMap = {};

  data.forEach((item) => {
    const location = item["Location"];
    const carrier = item["Shipping carriers"];
    const cost = item["Shipping costs"];

    if (locationFilter && location !== locationFilter) return;

    if (!costMap[carrier]) {
      costMap[carrier] = [];
    }

    costMap[carrier].push(cost);
  });

  const labels = Object.keys(costMap);
  const values = labels.map((label) => {
    const avg =
      costMap[label].reduce((a, b) => a + b, 0) / costMap[label].length;
    return parseFloat(avg.toFixed(2));
  });

  return { labels, values };
}
