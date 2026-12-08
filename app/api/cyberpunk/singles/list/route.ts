import { db } from "../../../../../lib/db/db";
import { CyberpunkSingles } from "../../../../../lib/db/schema";
import {
  and,
  asc,
  desc,
  eq,
  sql,
  like,
  getTableColumns,
} from "drizzle-orm";
import { NextResponse } from "next/server";

export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url);

    const search = searchParams.get("search") ?? "";
    const cyberpunkId = searchParams.get("cyberpunkId") ?? "";
    const externalId = searchParams.get("externalId") ?? "";
    const name = searchParams.get("name") ?? "";
    const subname = searchParams.get("subname") ?? "";
    const displayName = searchParams.get("displayName") ?? "";
    const slug = searchParams.get("slug") ?? "";
    const rulesText = searchParams.get("rulesText") ?? "";
    const flavorText = searchParams.get("flavorText") ?? "";
    const printingId = searchParams.get("printingId") ?? "";
    const setCode = searchParams.get("setCode") ?? "";
    const setName = searchParams.get("setName") ?? "";
    const rarity = searchParams.get("rarity") ?? "";
    const color = searchParams.get("color") ?? "";
    const cardType = searchParams.get("cardType") ?? "";
    const cost = searchParams.get("cost") ?? "";
    const power = searchParams.get("power") ?? "";
    const ram = searchParams.get("ram") ?? "";
    const artist = searchParams.get("artist") ?? "";
    const printNumber = searchParams.get("printNumber") ?? "";
    const classifications = searchParams.get("classifications") ?? "";
    const keywords = searchParams.get("keywords") ?? "";
    const legality = searchParams.get("legality") ?? "";
    const condition = searchParams.get("condition") ?? "";
    const quantity = searchParams.get("quantity") ?? "";
    const ourPrice = searchParams.get("ourPrice") ?? "";
    const sortPrice = searchParams.get("sortPrice") ?? "";
    const page = Math.max(1, Number(searchParams.get("page") ?? "1"));
    const pageSize = 10;

    const conditions = [];
    // console.log("HP RECEIVED BY API:", hp);

    if (cyberpunkId !== "") {
      conditions.push(eq(CyberpunkSingles.cyberpunkId, cyberpunkId));
    }
    if (externalId !== null && externalId !== "") {
      conditions.push(eq(CyberpunkSingles.externalId, externalId));
    }
    if (name) {
      conditions.push(like(CyberpunkSingles.name, `%${name}%`));
    }
    if (subname !== null && subname !== "") {
      conditions.push(eq(CyberpunkSingles.subname, subname));
    }
    if (displayName !== null && displayName !== "") {
      conditions.push(eq(CyberpunkSingles.displayName, displayName));
    }
    if (slug !== null && slug !== "") {
      conditions.push(eq(CyberpunkSingles.slug, slug));
    }
    if (rulesText !== null && rulesText !== "") {
      conditions.push(eq(CyberpunkSingles.rulesText, rulesText));
    }
    if (flavorText !== null && flavorText !== "") {
      conditions.push(eq(CyberpunkSingles.flavorText, flavorText));
    }
    if (printingId !== null && printingId !== "") {
      conditions.push(eq(CyberpunkSingles.printingId, printingId));
    }
    if (setCode) {
      conditions.push(eq(CyberpunkSingles.setCode, setCode));
    }
    if (setName) {
      conditions.push(eq(CyberpunkSingles.setName, setName));
    }
    if (rarity) {
      conditions.push(eq(CyberpunkSingles.rarity, rarity));
    }
    if (color) {
      conditions.push(eq(CyberpunkSingles.color, `%${color}%`));
    }
    if (cardType) {
      conditions.push(eq(CyberpunkSingles.cardType, cardType));
    }
    if (cost !== null && cost !== "") {
      conditions.push(eq(CyberpunkSingles.cost, Number(cost)));
    }
    if (power !== null && power !== "") {
      conditions.push(eq(CyberpunkSingles.power, Number(power)));
    }
    if (ram !== null && ram !== "") {
      conditions.push(eq(CyberpunkSingles.ram, Number(ram)));
    }
    if (artist) {
      conditions.push(eq(CyberpunkSingles.artist, artist));
    }
    if (printNumber) {
      conditions.push(eq(CyberpunkSingles.printNumber, printNumber));
    }
    if (classifications) {
      conditions.push(
        sql`EXISTS (
      SELECT 1
      FROM json_each(${CyberpunkSingles.classifications}) AS item
      WHERE item.value = ${classifications}
    )`,
      );
    }
    if (keywords) {
      conditions.push(
        sql`EXISTS (
      SELECT 1
      FROM json_each(${CyberpunkSingles.keywords}) AS item
      WHERE item.value = ${keywords}
    )`,
      );
    }
    if (legality) {
      conditions.push(eq(CyberpunkSingles.legality, legality));
    }
    if (condition !== null && condition !== "") {
      conditions.push(eq(CyberpunkSingles.condition, condition));
    }
    if (quantity !== null && quantity !== "") {
      conditions.push(eq(CyberpunkSingles.quantity, Number(quantity)));
    }
    if (ourPrice !== null && ourPrice !== "") {
      conditions.push(eq(CyberpunkSingles.ourPrice, Number(ourPrice)));
    }
    if (search) {
      conditions.push(like(CyberpunkSingles.name, `%${search}%`));
    }

    const where = conditions.length ? and(...conditions) : undefined;

    const rows = await db
      .select({
        ...getTableColumns(CyberpunkSingles),
      })
      .from(CyberpunkSingles)
      .where(where)
      .orderBy(
        sortPrice === "asc"
          ? asc(CyberpunkSingles.ourPrice)
          : sortPrice === "desc"
            ? desc(CyberpunkSingles.ourPrice)
            : asc(CyberpunkSingles.printNumber),
      )
      .limit(pageSize)
      .offset((page - 1) * pageSize);
    const totalCount = await db
      .select({ id: CyberpunkSingles.id })
      .from(CyberpunkSingles)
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
