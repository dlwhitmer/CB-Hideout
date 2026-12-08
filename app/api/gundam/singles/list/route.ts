import { db } from "../../../../../lib/db/db";
import { gundamSingles, gundamPrices } from "../../../../../lib/db/schema";
import {
  and,
  asc,
  desc,
  eq,
  gte,
  lte,
  like,
  getTableColumns,
} from "drizzle-orm";
import { NextResponse } from "next/server";

export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url);

    const search = searchParams.get("search") ?? "";
    const cardType = searchParams.get("cardType") ?? "";
    const minPrice = searchParams.get("minPrice");
    const maxPrice = searchParams.get("maxPrice");
    const sortPrice = searchParams.get("sortPrice") ?? "";
    const hp = searchParams.get("hp");
    const ap = searchParams.get("ap");
    const cost = searchParams.get("cost");
    const level = searchParams.get("level");
    const rarity = searchParams.get("rarity") ?? "";
    const setCode = searchParams.get("setCode") ?? "";
    const color = searchParams.get("color") ?? "";
    const trait = searchParams.get("trait");
    const page = Math.max(1, Number(searchParams.get("page") ?? "1"));
    const pageSize = 10;

    const conditions = [];
    // console.log("HP RECEIVED BY API:", hp);

    if (cardType) {
      conditions.push(like(gundamSingles.cardType, `%${cardType}%`));
    }
    if (hp !== null && hp !== "") {
      conditions.push(eq(gundamSingles.hp, Number(hp)));
    }
    if (ap !== null && ap !== "") {
      conditions.push(eq(gundamSingles.ap, Number(ap)));
    }
    if (level !== null && level !== "") {
      conditions.push(eq(gundamSingles.level, Number(level)));
    }
    if (color) {
      conditions.push(like(gundamSingles.color, `%${color}%`));
    }
    if (cost !== null && cost !== "") {
      conditions.push(eq(gundamSingles.cost, Number(cost)));
    }
    if (trait) {
      conditions.push(like(gundamSingles.trait, `%${trait}%`));
    }

    if (rarity) {
      conditions.push(eq(gundamSingles.rarity, rarity));
    }
    if (minPrice) {
      conditions.push(gte(gundamPrices.marketPrice, Number(minPrice)));
    }

    if (maxPrice) {
      conditions.push(lte(gundamPrices.marketPrice, Number(maxPrice)));
    }

    if (setCode) {
      conditions.push(eq(gundamSingles.setCode, setCode));
    }

    if (search) {
      conditions.push(like(gundamSingles.name, `%${search}%`));
    }

    const where = conditions.length ? and(...conditions) : undefined;
    
    const rows = await db
      .select({
        ...getTableColumns(gundamSingles),
        marketPrice: gundamPrices.marketPrice,
      })
      .from(gundamSingles)
      .leftJoin(gundamPrices, eq(gundamSingles.cardNumber, gundamPrices.cardId))
      .where(where)
      .orderBy(
        sortPrice === "asc"
          ? asc(gundamPrices.marketPrice)
          : sortPrice === "desc"
            ? desc(gundamPrices.marketPrice)
            : asc(gundamSingles.cardNumber),
      )
      .limit(pageSize)
      .offset((page - 1) * pageSize);

    const totalCount = await db
      .select({ id: gundamSingles.id })
      .from(gundamSingles)
      .where(where);

    return NextResponse.json({
      data: rows,
      total: totalCount.length,
      pageSize,
    });
  } catch (error) {
    console.error("Gundam SINGLES LIST ERROR:", error);
    return NextResponse.json(
      {
        error:
          error instanceof Error
            ? error.message
            : "Failed to load Gundam singles.",
      },
      { status: 500 },
    );
  }
}
