
import { NextResponse } from "next/server";
import { db } from "../../../../lib/db/db";
import { products } from "../../../../lib/db/schema";

const searchTerms = [
  "Booster",
  "Commander",
  "Starter Deck",
  "Bundle",
  "Prerelease",
  "Collector",
  "Gift",
  "Deck",
  "Pack",
  "Case",
];

const GAME_ID = 1;
const GAME_NAME = "Magic";
const LIMIT = 100;
const BATCH_SIZE = 50;

function getProductType(name: string) {
  const productName = name.toLowerCase();

  if (/\bcase\b/.test(productName)) return "Case";
  if (/collector.*booster box/.test(productName)) return "Collector Booster Box";
  if (/booster box/.test(productName)) return "Booster Box";
  if (/booster pack/.test(productName)) return "Booster Pack";
  if (/commander/.test(productName)) return "Commander Deck";
  if (/starter deck/.test(productName)) return "Starter Deck";
  if (/prerelease/.test(productName)) return "Prerelease Kit";
  if (/bundle/.test(productName)) return "Bundle";
  if (/\bdeck\b/.test(productName)) return "Deck";

  return "Other Sealed Product";
}

export async function GET() {
  try {
    const allProducts = new Map<number, any>();

    // Retrieve all pages for each search term
    for (const term of searchTerms) {
      let offset = 0;
      let total = 0;

      do {
        const url = new URL(
          `${process.env.TCGAPIS_BASE_URL}/search`
        );

        url.searchParams.set("q", term);
        url.searchParams.set("game", String(GAME_ID));
        url.searchParams.set("limit", String(LIMIT));
        url.searchParams.set("offset", String(offset));

        const response = await fetch(url.toString(), {
          headers: {
            "x-api-key": process.env.TCGAPIS_API_KEY!,
          },
          cache: "no-store",
        });

        const data = await response.json();

        if (!response.ok || !data.success) {
          throw new Error(data.error || `Search failed: ${term}`);
        }

        total = data.total;

        for (const item of data.data) {
          if (item.isSealed === true) {
            allProducts.set(item.productId, item);
          }
        }

        offset += data.limit;
      } while (offset < total);
    }

    // Convert API results into your database format
    const productsToInsert = Array.from(allProducts.values()).map(
      (item) => ({
        productId: item.productId,
        game: GAME_NAME,
        tcgplayerModifiedOn: item.modifiedOn ?? null,
        productType: getProductType(item.name),
        setCode: item.abbreviation || null,
        setName: item.expansionName || null,
        groupId: item.groupId ?? null,
        productUrl: item.url || null,
        productName: item.name,
        imageUrl: item.imageUrl || item.image || null,
        quantity: 0,
      })
    );

    // Insert in batches and skip existing product IDs
    let insertedCount = 0;

    for (
      let i = 0;
      i < productsToInsert.length;
      i += BATCH_SIZE
    ) {
      const batch = productsToInsert.slice(i, i + BATCH_SIZE);

      const inserted = await db
        .insert(products)
        .values(batch)
        .onConflictDoNothing()
        .returning({ productId: products.productId });

      insertedCount += inserted.length;
    }

    return NextResponse.json({
      success: true,
      game: GAME_NAME,
      uniqueProductsFound: productsToInsert.length,
      inserted: insertedCount,
      skippedExisting: productsToInsert.length - insertedCount,
    });
  } catch (error) {
    console.error("TCGAPIs import error:", error);

    return NextResponse.json(
      { error: "Unable to import sealed products" },
      { status: 500 }
    );
  }
}
