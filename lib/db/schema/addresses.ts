import { sqliteTable, integer, text } from "drizzle-orm/sqlite-core";
import { Users } from "./users";
export const Addresses=sqliteTable("addresses",{
    id: integer("id").primaryKey({autoIncrement:true}),
     userId: integer("user_id")
          .notNull()
          .references(() => Users.id),
    firstName:text("first_name").notNull(),
    lastName:text("last_name").notNull(),
    addressType:text("address_type").notNull(),
    addressLabel:text("address_label").notNull(),
    address:text("address").notNull(),
    apartmentSuite:text("apartment_suite"),
    poBox:text("po_box"),
    city:text("city").notNull(),
    state:text("state").notNull(),
    zipCode:text("zip_code").notNull(),
    country:text("country").default("USA").notNull(),
    phoneNumber:text("phone_number"),
    isDefaultShipping:integer("is_default_shipping",{mode:"boolean"}).notNull().default(false),
    isDefaultBilling:integer("is_default_billing",{mode:"boolean"}).notNull().default(false),
});