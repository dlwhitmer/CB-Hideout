import { sqliteTable, integer, text } from "drizzle-orm/sqlite-core";
import { InferSelectModel, InferInsertModel } from "drizzle-orm";

export const storeSales = sqliteTable("store_sales", {
  id: integer("id").primaryKey().notNull(),
  transactionNumber: text("transaction_number").notNull(),
  subtotal: integer("subtotal").notNull(),
  tax: integer("tax").notNull(),
  total:integer("total"),
  paymentMethod:text("payment_method"),
  sku: text("sku").notNull(),
  quantity: integer("quantity").notNull(),
  salePrice: integer("sale_price").notNull(),
  soldAt: text("sold_at").notNull(),
});

export type SelectStoreSale = InferSelectModel<typeof storeSales>;
export type InsertStoreSale = InferInsertModel<typeof storeSales>;