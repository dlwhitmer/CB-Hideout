import { sqliteTable, text, integer } from "drizzle-orm/sqlite-core";
import { Users } from "./users";
export const EmailVerification = sqliteTable(
  "email_verification",
  {
    id: integer("id").primaryKey({ autoIncrement: true }),

    userId: integer("user_id")
      .notNull()
      .references(() => Users.id),

    token: text("token").notNull(),

    expiresAt: integer("expires_at").notNull(),
  }
);