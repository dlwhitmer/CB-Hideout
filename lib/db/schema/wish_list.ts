import { sqliteTable, integer, text } from "drizzle-orm/sqlite-core";
import { Users } from "./users";
export const Wishlist=sqliteTable("wish_list",{
    id: integer("id").primaryKey().notNull(),
     userId: integer("user_id")
          .notNull()
          .references(() => Users.id),
    productId:text("product_id").notNull(),
    game: text("game").notNull(),
    createdAt: text("created_at").notNull(),
}
);