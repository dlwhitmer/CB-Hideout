import { sqliteTable, integer, real, text } from "drizzle-orm/sqlite-core";
import { sql } from "drizzle-orm";
import { Users } from "./users";
export const Orders=sqliteTable("orders",{
    id: integer("id").primaryKey().notNull(),
    userId: integer("user_id")
         .notNull()
         .references(() => Users.id),
    orderNumber:text("order_number").notNull().unique(),
    orderDate: integer("order_date", { mode: "timestamp" })
  .notNull().default(sql`(unixepoch())`),
    subtotal:real("subtotal").notNull(),
    shipping: real("shipping").notNull(),
    paymentStatus: text("payment_status").notNull(),
    orderStatus:text("order_status").notNull(),
    shippingAddressId:text("shipping_address-id").notNull(),
    billingAddressId:text("billing_address_id").notNull(),

})