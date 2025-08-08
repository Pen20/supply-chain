import fs from "fs/promises";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

export async function getDefectData() {
  const filePath = path.join(__dirname, "../data/supplyChainData.json");
  const jsonData = await fs.readFile(filePath, "utf-8");
  const data = JSON.parse(jsonData);

  const modeMap = {};

  data.forEach((item) => {
    const mode = item["Transportation modes"];
    const defectRate = item["Defect rates"];

    if (!modeMap[mode]) {
      modeMap[mode] = [];
    }

    modeMap[mode].push(defectRate);
  });

  const labels = Object.keys(modeMap);
  const values = labels.map((label) => {
    const avg =
      modeMap[label].reduce((a, b) => a + b, 0) / modeMap[label].length;
    return parseFloat(avg.toFixed(2));
  });

  return { labels, values };
}
