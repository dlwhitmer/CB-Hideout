import { NextResponse } from "next/server";
import { db } from "../../../../../lib/db/db";
import { gundamPrices, gundamSearch } from "../../../../../lib/db/schema";
import { mapGundamPricesToDB } from "../../../../../lib/mappers/gundam_prices";

export async function GET() {
  try {
    let totalImported = 0;

    const products = await db.select().from(gundamSearch).limit(1);

    for (const card of products) {
      const res = await fetch(
        `https://api.tcgapi.dev/v1/cards/${card.productId}/prices`,
        {
          headers: {
            "User-Agent": "DanTCG-App/1.0",
            "X-API-Key": process.env.TCG_API_KEY!,
          },
        }
      );

      if (!res.ok) {
        console.error("PRICE REQUEST FAILED:", card.productId, res.status);
        continue;
      }

      const json = await res.json();

      if (!json.data) continue;

      const prices = Array.isArray(json.data) ? json.data : [json.data];

      for (const price of prices) {
        const mapped = mapGundamPricesToDB({
          ...price,
          cardId: card.productId,
        });

        await db.insert(gundamPrices).values(mapped);

        console.log("INSERTED PRICE:", card.productId);
        totalImported++;
      }
    }

    return NextResponse.json({
      success: true,
      imported: totalImported,
    });
  } catch (err: any) {
    console.error("IMPORT ERROR:", err);
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}