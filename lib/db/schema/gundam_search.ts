import { sqliteTable, text, real, integer } from "drizzle-orm/sqlite-core";
import { InferSelectModel, InferInsertModel } from "drizzle-orm";

export const gundamSearch = sqliteTable("gundam_search", {
  id: integer("id").primaryKey(),
  productId: integer("product_id").notNull(),
  name: text("name").notNull(),
  groupId: integer("group_id"),
  setName: text("set_name").notNull(),
  cardNumber: text("card_number").notNull(),
  rarity: text("rarity").notNull(),
  imageUrl: text("image_url").notNull(),
  url: text("url"),
  cardId: text("card_id"),
  artist: text("artist"),
  game: text("game"),
  market: real("market"),
  printing: text("printing"),
  gameData: text("game_data"),
  character: text("character"),
  varientPremium: text("varient_premium"),
  attribution: text("attribution"),
  tickermintUrl: text("tikermint_url"),
});

export type SelectGundamSearch = InferSelectModel<typeof gundamSearch>;
export type InsertGundamSearch = InferInsertModel<typeof gundamSearch>;
