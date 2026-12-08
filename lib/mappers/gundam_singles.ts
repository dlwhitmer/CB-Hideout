import { InsertGundamSingle } from "../db/schema/gundam_singles";

export function mapGundamSingleToDB(single: any): InsertGundamSingle {
  return {
    productId: single.product_id,
    cardNumber: single.card_number,
    name: single.name,
    setCode: single.set_code,
    setName: single.set_name,
    rarity: single.rarity,
    cardType: single.card_type,
    color: single.color ?? null,
    ap: Number(single.ap ?? "0"),
    hp: Number(single.hp ?? "0"),
    level: Number(single.level ?? "0"),
    cost: Number(single.cost ?? "0"),
    zone: single.zone,
    trait: single.trait,
    traits: single.traits ?? [],
    link:single.link ?? "",
    effect: single.effect,
    keywordEffects: single.keyword_effects ?? [],
    linkRefs: single.link_refs ?? [],
    imageUrl: single.image_url,
    ourPrice: 0,
    quantity: single.quantity ?? 0,
  };
}

