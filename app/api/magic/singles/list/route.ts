import { db } from "../../../../../lib/db/db";
import { magicSingles, magicPrices } from "../../../../../lib/db/schema";
import { and, eq, or,asc, desc, lte, gte, like, getTableColumns } from "drizzle-orm";

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const search = searchParams.get("search") ?? "";

  const typeLine = searchParams.get("typeLine") ?? "";
  const rarity = searchParams.get("rarity") ?? "";
  const set = searchParams.get("set") ?? "";
  const subtype = searchParams.get("subtype") ?? "";
  const colors = searchParams.get("colors") ?? "";
  const minPrice = searchParams.get("minPrice");
  const maxPrice = searchParams.get("maxPrice");
  const finishes = searchParams.get("finishes") ?? "";
  const page = Number(searchParams.get("page") ?? "1");
  const sortPrice = searchParams.get("sortPrice") ?? "";

  const pageSize = 10;

  const conditions = [];

  if (minPrice) {
    conditions.push(gte(magicPrices.ourPrice, Number(minPrice)));
  }

  if (maxPrice) {
    conditions.push(lte(magicPrices.ourPrice, Number(maxPrice)));
  }

  if (typeLine) {
    conditions.push(
      or(
        like(magicSingles.frontTypeLine, `%${typeLine}%`),
        like(magicSingles.backTypeLine, `%${typeLine}%`),
      ),
    );
  }
  if (subtype) {
    conditions.push(
      or(
        like(magicSingles.frontTypeLine, `%${subtype}%`),
        like(magicSingles.backTypeLine, `%${subtype}%`),
      )!,
    );
  }
  if (colors) {
    conditions.push(
      or(
        like(magicSingles.frontColors, `%${colors}%`),
        like(magicSingles.backColors, `%${colors}%`),
      )!,
    );
  }
  if (finishes) {
    conditions.push(like(magicSingles.finishes, `%${finishes}%`));
  }

  if (rarity) {
    conditions.push(eq(magicSingles.rarity, rarity));
  }

  if (set) {
    conditions.push(eq(magicSingles.setCode, set));
  }
  if (search) {
    conditions.push(like(magicSingles.name, `%${search}%`));
  }

  // const test = await db.select().from(magicSingles).limit(5);

  // console.log("FIRST MAGIC CARDS:", test);
  const where = conditions.length ? and(...conditions) : undefined;

  const rows = await db
    .select({
      ...getTableColumns(magicSingles),
      ourPrice: magicPrices.ourPrice,
    })
    .from(magicSingles)
    .leftJoin(magicPrices, eq(magicSingles.scryfallId, magicPrices.scryfallId))
    .where(where)
    .orderBy(
  sortPrice === "asc"
    ? asc(magicPrices.ourPrice)
    : sortPrice === "desc"
      ? desc(magicPrices.ourPrice)
      : asc(magicSingles.collectorNumber))
    .limit(pageSize)
    .offset((page - 1) * pageSize);

  const totalCount = await db.select().from(magicSingles).where(where);

  return Response.json({
    data: rows,
    total: totalCount.length,
    pageSize,
  });
}
