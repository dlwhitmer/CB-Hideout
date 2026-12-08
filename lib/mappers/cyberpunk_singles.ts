import { InsertCyberpunkSingle } from "../db/schema/cyberpunk_singles";

export function mapCyberpunkSingleToDb(single:any):InsertCyberpunkSingle{
    return{
        cyberpunkId: single.id,
        externalId: single.external_id,
        name:single.name,
        subname:single.subname,
        displayName:single.display_name,
        slug:single.slug,
        rulesText:single.rules_text,
        flavorText:single.flavor_text,
        printingId:single.printing_id,
        setCode:single.set.code,
        setName:single.set.name,
        rarity:single.rarity,
        imageUrl:single.image_url,
        color:single.color,
        cardType:single.card_type,
        cost:single.cost,
        power:single.power,
        ram:single.ram,
        artist:single.artist,
        printNumber:single.print_number,
        classifications:single.classifications,
        keywords:single.keywords,
        legality:single.legality,
    }
};