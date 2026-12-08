
import fs from "node:fs/promises";

const BASE_URL = "https://cyberpunkdb.com/api/v1/cards";
const LIMIT = 100;

async function downloadCards() {
  let page = 1;
  let allCards = [];
  let hasMore = true;

  while (hasMore) {
    console.log(`Downloading page ${page}...`);

    const response = await fetch(
      `${BASE_URL}?page=${page}&limit=${LIMIT}`
    );

    if (!response.ok) {
      throw new Error(`API error: ${response.status}`);
    }

    const result = await response.json();

    allCards.push(...result.data);

    console.log(`Downloaded ${allCards.length} cards so far.`);

    hasMore = result.pagination.hasMore;
    page++;
  }

  await fs.mkdir("data", { recursive: true });

  await fs.writeFile(
    "data/cyberpunk-cards.json",
    JSON.stringify(allCards, null, 2),
    "utf8"
  );

  console.log(`Finished! Downloaded ${allCards.length} cards.`);
  console.log("Saved to data/cyberpunk-cards.json");
}

downloadCards().catch(console.error);
