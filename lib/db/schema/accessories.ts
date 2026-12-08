import { sqliteTable, text,integer } from "drizzle-orm/sqlite-core";
import { InferSelectModel, InferInsertModel } from "drizzle-orm";

export const Accessories = sqliteTable("accessories", {
  id: integer().primaryKey(),
  productId: text().notNull().unique(),
  name: text().notNull(),
  game: text().notNull(),
  type: text().notNull(),
  price: integer().notNull(),     // store as number (cents or whole)
  imageUrl: text(),           // allow null
  quantity: integer().notNull().default(0),
  description: text().notNull(),
});

export type SelectAccessories = InferSelectModel<typeof Accessories>;
export type InsertAccessories = InferInsertModel<typeof Accessories>;