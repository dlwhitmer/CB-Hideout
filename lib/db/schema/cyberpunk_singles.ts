import { sqliteTable, real, text, integer } from "drizzle-orm/sqlite-core";
import { InferSelectModel, InferInsertModel } from "drizzle-orm";

export const CyberpunkSingles = sqliteTable("cyberpunk_singles",{
    id: integer("id").primaryKey(),
    cyberpunkId: text("cyberpunk_id").notNull().unique(),
    externalId: text("external_id").notNull(),
    name: text("name").notNull(),
    subname:text("subname"),
    displayName:text("display_name").notNull(),
    slug: text("slug").notNull(),
    rulesText:text("rules_text"),
    flavorText:text("flavor_text"),
    printingId:text("printing_id").notNull(),
    setCode:text("set_code").notNull(),
    setName:text("set_name").notNull(),
    rarity:text("rarity").notNull(),
    imageUrl:text("image_url").notNull(),
    color:text("color").notNull(),
    cardType:text("card_type").notNull(),
    cost:integer("cost"),
    power:integer("power"),
    ram:integer("ram"),
    artist:text("artist").notNull(),
    printNumber: text("print_number").notNull(),
    classifications:text("classifications",{mode: "json"}).notNull(),
    keywords:text("keywords",{mode: "json"}).notNull(),
    legality:text("legality").notNull(),
    condition:text("condition"),
    quantity:integer("quantity").default(1),
    ourPrice:real("our_price"),
});

export type SelectCyberpunkSingle = InferSelectModel<typeof CyberpunkSingles>;
export type InsertCyberpunkSingle = InferInsertModel<typeof CyberpunkSingles>;