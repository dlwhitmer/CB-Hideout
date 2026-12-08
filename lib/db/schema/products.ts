import { sqliteTable, text, integer, real } from "drizzle-orm/sqlite-core";
import { InferSelectModel, InferInsertModel } from "drizzle-orm";

export const products = sqliteTable("products", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  productId: integer("product_id").notNull().unique(),
  game: text("game").notNull(),
  tcgplayerModifiedOn: text("tcgplayer_modified_on"),
  productType: text("product_type"),
  setCode: text("set_code"),
  setName: text("set_name"),
  groupId: integer("group_id"),
  productUrl: text("product_url"),
  productName: text("product_name"),

  releaseDate: text("release_date"),
  cardsPerPack: integer("cards_per_pack"),
  packsPerBox: integer("packs_per_box"),

  ourPrice: real("our_price"),
  marketPrice: real("market_price"),

  imageUrl: text("image_url"),
  description: text("description"),

  quantity: integer("quantity").default(0),
  status: text("status").default("Active"),
});

export type Product = InferSelectModel<typeof products>;
export type NewProduct = InferInsertModel<typeof products>;
