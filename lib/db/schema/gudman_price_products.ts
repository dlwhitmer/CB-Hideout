import { sqliteTable, text, real, integer } from "drizzle-orm/sqlite-core";
import { InferSelectModel, InferInsertModel } from "drizzle-orm";

export const gundamPriceProducts = sqliteTable("gundam_price_products", {
  id: integer("id").primaryKey(),
  productId: integer("product_id").notNull(),
  name: text("name").notNull(),
  groupId: integer("group_id").notNull(),
  setName: text("set_name").notNull(),
  cardNumber: text("card_number").notNull(),
  imageUrl: text("image_url").notNull(),
  market: real("market"),
  tikermintUrl: text("tikermint_url"),
  ourPrice: real("our_price"),
  lastUpdated: text("last_updated"),
});

export type SelectGundamPriceProduct = InferSelectModel<typeof gundamPriceProducts>;
export type InsertGundamPriceProduct = InferInsertModel<typeof gundamPriceProducts>;
