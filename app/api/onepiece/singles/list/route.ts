import { db } from "../../../../../lib/db/db";
import { onePieceSingles } from "../../../../../lib/db/schema/onepiece_singles";
import { and, eq, gte, lte, isNull, like, getTableColumns } from "drizzle-orm";
import { NextResponse } from "next/server";

export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url);

    const search = searchParams.get("search") ?? "";
    const cardType = searchParams.get("cardType") ?? "";
    const rarity = searchParams.get("rarity") ?? "";
    const setId = searchParams.get("setId") ?? "";
    const cardColor = searchParams.get("cardColor") ?? "";
    const minCounterAmt = searchParams.get("minCounterAmt");
    const maxCounterAmt = searchParams.get("maxCounterAmt");
    const counterAmtNone = searchParams.get("counterAmtNone");
    const minPrice = searchParams.get("minPrice");
    const maxPrice = searchParams.get("maxPrice");
    const cardCost = searchParams.get("cardCost") ?? "";
    const cardPower = searchParams.get("cardPower") ?? "";
    const counterAmount =
      searchParams.get("counterAmount") === "null"
        ? ""
        : (searchParams.get("counterAmount") ?? "");
    const attribute = searchParams.get("attribute") ?? "";
    const life =
      searchParams.get("life") === "null"
        ? ""
        : (searchParams.get("life") ?? "");
    const page = Math.max(1, Number(searchParams.get("page") ?? "1"));
    const pageSize = 10;

    const conditions = [];

    if (cardType) {
      conditions.push(like(onePieceSingles.cardType, `%${cardType}%`));
    }
    if (cardCost) {
      conditions.push(like(onePieceSingles.cardCost, `%${cardCost}%`));
    }
    if (minPrice) {
      conditions.push(gte(onePieceSingles.marketPrice, Number(minPrice)));
    }

    if (counterAmount === "null") {
      conditions.push(isNull(onePieceSingles.counterAmount));
    }

    if (maxPrice) {
      conditions.push(lte(onePieceSingles.marketPrice, Number(maxPrice)));
    }
    if (rarity) {
      conditions.push(like(onePieceSingles.rarity, `%${rarity}%`));
    }

    if (cardColor) {
      conditions.push(like(onePieceSingles.cardColor, `%${cardColor}%`));
    }
    if (cardPower) {
      conditions.push(like(onePieceSingles.cardPower, `%${cardPower}%`));
    }

    if (minCounterAmt !== null) {
      conditions.push(
        gte(onePieceSingles.counterAmount, Number(minCounterAmt)),
      );
    }

    if (maxCounterAmt !== null) {
      conditions.push(
        lte(onePieceSingles.counterAmount, Number(maxCounterAmt)),
      );
    }
    // Counter Amount is NULL (None)
    if (counterAmtNone === "true") {
      conditions.push(isNull(onePieceSingles.counterAmount));
    }

    if (attribute) {
      conditions.push(like(onePieceSingles.attribute, `%${attribute}%`));
    }

    if (life) {
      conditions.push(like(onePieceSingles.life, `%${life}%`));
    }

    if (setId) {
      conditions.push(eq(onePieceSingles.setId, setId));
    }

    if (search) {
      conditions.push(like(onePieceSingles.cardName, `%${search}%`));
    }

    const where = conditions.length ? and(...conditions) : undefined;

    const rows = await db
      .select(getTableColumns(onePieceSingles))
      .from(onePieceSingles)
      .where(where)
      .orderBy(onePieceSingles.cardSetId)
      .limit(pageSize)
      .offset((page - 1) * pageSize);

    const totalCount = await db
      .select({ id: onePieceSingles.id })
      .from(onePieceSingles)
      .where(where);

    return NextResponse.json({
      data: rows,
      total: totalCount.length,
      pageSize,
    });
  } catch (error) {
    console.error("ONE PIECE SINGLES LIST ERROR:", error);

    return NextResponse.json(
      {
        error:
          error instanceof Error
            ? error.message
            : "Failed to load One Piece singles.",
      },
      { status: 500 },
    );
  }
}
