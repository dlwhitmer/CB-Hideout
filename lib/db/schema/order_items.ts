import { sqliteTable, integer, real, text } from "drizzle-orm/sqlite-core";

export const orderItems=sqliteTable("order_items",{
    id: integer("id").primaryKey().notNull(),
    orderId:text("order_id").notNull(),
    productId:text("product_id").notNull(),
    game:text("game").notNull(),
    productName:text("product_name").notNull(),
    condition:text("condition").notNull(),
    quantity:integer("quantity").notNull(),
    unitPrice:real("unit_price").notNull(),
    subtotal:real("subtotal").notNull(),
});