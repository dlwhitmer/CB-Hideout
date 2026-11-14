import { sqliteTable, text, real, integer } from "drizzle-orm/sqlite-core";
import { InferSelectModel, InferInsertModel } from "drizzle-orm";

export const gundamPrices = sqliteTable("gundam_prices", {

  id: integer("id").primaryKey(),
  cardId: integer("card_id").notNull(),
  printing: text("printing"),
  marketPrice: real("market_price"),
  marketPriceAsOf: text("market_price_as_of").notNull(),
  lowPrice: real("low_price"),
  medianPrice: real("median_price"),
  lowestWithShipping: real("lowest_with_shopping"),
  buylistPrice: real("buylist_price"),
  priceChange24h: real("price_change_24h"),
  priceChange7d: real("price_change_7d"),
  priceChange30d: real("price_change_30d"),
  lastUpdatedAt: text("last_updated_at"),
});

export type SelectGundamPrice = InferSelectModel<typeof gundamPrices>;
export type InsertGundamPrice = InferInsertModel<typeof gundamPrices>;
