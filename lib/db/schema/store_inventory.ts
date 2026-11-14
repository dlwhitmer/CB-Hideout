import { sqliteTable, integer, text } from "drizzle-orm/sqlite-core";
import { InferSelectModel, InferInsertModel } from "drizzle-orm";

export const storeInventory = sqliteTable("store_inventory", {
  id: integer("id").primaryKey().notNull(),
  sku: text("sku").notNull().unique(),
  game: text("game").notNull(),
  productId: text("product_id").notNull(),
  condition: text("condition").notNull(),
  finish: text("finish").notNull(),
  language: text("language").notNull(),
  purchaseCost: integer("purchase_cost").notNull(),
  ourPrice: integer("our_price").notNull(),
  status: text("status").notNull(),
  aquiredAt: text("aquired_at").notNull(),
  soldAt: text("sold_at"),
  name: text("name").notNull(),
  quantity: integer("quantity").notNull(),
});

export type SelectStoreInventory = InferSelectModel<typeof storeInventory>;
export type InsertStoreInventory = InferInsertModel<typeof storeInventory>;