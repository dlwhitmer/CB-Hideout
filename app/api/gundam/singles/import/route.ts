import { NextResponse } from "next/server";
import { eq } from "drizzle-orm";
import { db } from "../../../../../lib/db/db";
import { gundamSingles } from "../../../../../lib/db/schema";

export async function POST(request: Request) {
  try {
    const { setCode, productId } = await request.json();

    if (!setCode || !productId) {
      return NextResponse.json(
        { success: false, error: "Set code and card number are required." },
        { status: 400 },
      );
    }

    const response = await fetch(
      `https://api.gcgapi.com/v1/cards?set_code=${encodeURIComponent(setCode)}&limit=250&offset=0`,
      {
        headers: { "User-Agent": "DanTCG-App/1.0" },
        cache: "no-store",
      },
    );

    if (!response.ok) {
      throw new Error(`Gundam API error: ${response.status}`);
    }

    const payload = await response.json();
    const cards = Array.isArray(payload.data) ? payload.data : [];
    console.log("TOTAL CARDS RETURNED:", cards.length);
    console.log("FIRST CARD:", cards[0]);
    console.log("LOOKING FOR:", setCode, productId);

    const selectedCard = cards.find(
      (card: any) => card.set_code === setCode && card.product_id === productId,
    );
    console.log("RAW SELECTED CARD:", {
      ap: selectedCard.ap,
      hp: selectedCard.hp,
      ap_raw: selectedCard.ap_raw,
      hp_raw: selectedCard.hp_raw,
    });

    if (!selectedCard) {
      return NextResponse.json(
        { success: false, error: "That card printing could not be found." },
        { status: 404 },
      );
    }

    const existing = await db
      .select()
      .from(gundamSingles)
      .where(eq(gundamSingles.productId, selectedCard.product_id))
      .limit(1);

    if (existing.length > 0) {
      return NextResponse.json(
        { success: false, error: "This card printing is already imported." },
        { status: 409 },
      );
    }
    console.log("AP:", selectedCard.ap);
    console.log("HP:", selectedCard.hp);
    console.log("AP TYPE:", typeof selectedCard.ap);
    console.log("HP TYPE:", typeof selectedCard.hp);
    await db.insert(gundamSingles).values({
      productId: selectedCard.product_id,
      cardNumber: selectedCard.card_number,
      name: selectedCard.name,
      setName: selectedCard.set_name,
      setCode: selectedCard.set_code ?? "",
      rarity: selectedCard.rarity ?? "",
      cardType: selectedCard.card_type,
      color: selectedCard.color ?? "",
      level: selectedCard.level,
      cost: selectedCard.cost,
      ap: selectedCard.ap ?? 0,
      hp: selectedCard.hp ?? 0,
      zone: selectedCard.zone === "-" ? "" : selectedCard.zone,
      link: selectedCard.link === "-" ? "" : selectedCard.link,
      linkRefs: selectedCard.link_refs ?? [],
      trait: selectedCard.trait === "-" ? "" : selectedCard.trait,
      traits: selectedCard.traits ?? [],
      effect: selectedCard.effect === "-" ? "" : selectedCard.effect,
      keywordEffects: selectedCard.keyword_effects ?? [],
      imageUrl: selectedCard.image_url,
      condition: selectedCard.condition,
      ourPrice: 0,
      quantity: selectedCard.quantity ?? 0,
    });

    return NextResponse.json({
      success: true,
      message: `${selectedCard.name} imported successfully.`,
    });
  } catch (error) {
    console.error("GUNDAM SINGLE IMPORT ERROR:", error);
    console.error(
      "ERROR DETAILS:",
      JSON.stringify(error, Object.getOwnPropertyNames(error)),
    );

    return NextResponse.json(
      {
        success: false,
        error: error instanceof Error ? error.message : "Import failed.",
      },
      { status: 500 },
    );
  }
}
