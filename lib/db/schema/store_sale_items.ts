import { sqliteTable, text, integer } from "drizzle-orm/sqlite-core";
import { InferSelectModel, InferInsertModel} from "drizzle-orm";

export const StoreSaleItems=sqliteTable("store_sale_items",{
id: integer("id").primaryKey().notNull(),
saleId:text("sale_id"),
inventoryId:text("inventory_id"),
sku:text("sku"),
salePrice:integer("sale_price")
})
