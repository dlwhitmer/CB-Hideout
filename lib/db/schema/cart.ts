import { sqliteTable, integer, text } from "drizzle-orm/sqlite-core";
import { Users } from "./users";

export const Cart = sqliteTable("cart", {
  id: integer().primaryKey(),

  userId: integer("user_id")
    .notNull()
    .references(() => Users.id),

  game: text().notNull(), // magic, onepiece, gundam, lorcana, riftbound

  productId: text("product_id").notNull(),

  condition: text().notNull().default("NM"),

  finish: text().notNull().default("Normal"),

  quantity: integer().notNull().default(1),

  addedAt: integer("added_at", { mode: "timestamp" })
    .notNull()
    .$defaultFn(() => new Date()),
});