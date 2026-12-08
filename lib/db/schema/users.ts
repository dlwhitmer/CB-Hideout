import { sqliteTable, integer, text } from "drizzle-orm/sqlite-core";

export const Users = sqliteTable("users", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  accountStatus: text("account_status").notNull().default("active"),
  username: text("username").notNull().unique(),
  passwordHash: text("password_hash").notNull(),
  firstName: text("first_name"),
  lastName: text("last_name"),
  address: text(),
  po_box: text(),
  city: text(),
  state: text(),
  zipcode: text(),
  e_mail: text("e_mail"),
});