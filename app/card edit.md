export function mapGundamCardToDB(card: any): InsertGundamCard {
  return {
    productId: single.product_id,
    cardNumber: single.card_number,
    name: single.name,
    setCode: single.set_code,
    setName: single.set_name,
    rarity: single.rarity,
    cardType: single.card_type,
    color: single.color ?? null,
    ap: String(single.ap ?? "0"),
    hp: String(single.hp ?? "0"),
    level: String(single.level ?? "0"),
    cost: String(single.cost ?? "0"),
    zone: single.zone,
    trait: single.trait,
    traits: single.traits ?? [],
    effect: single.effect,
    keywordEffects: single.keyword_effects ?? [],
    linkRefs: single.link_refs ?? [],
    imageUrl: single.image_url,
  };
}
