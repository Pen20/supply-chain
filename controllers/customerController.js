import fs from "fs/promises";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

export async function getCustomerData() {
  const filePath = path.join(__dirname, "../data/supplyChainData.json");
  const jsonData = await fs.readFile(filePath, "utf-8");
  const data = JSON.parse(jsonData);

  const demographicsMap = {};

  data.forEach((item) => {
    const group = item["Customer demographics"];
    const sold = item["Number of products sold"];

    if (!demographicsMap[group]) {
      demographicsMap[group] = 0;
    }

    demographicsMap[group] += sold;
  });

  const labels = Object.keys(demographicsMap);
  const values = labels.map((label) => demographicsMap[label]);

  return { labels, values };
}
