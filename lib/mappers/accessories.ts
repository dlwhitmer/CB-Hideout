import {SelectAccessories} from "../db/schema/accessories";


export function mapAccessories(accessories: SelectAccessories) {
  return {
    productId: accessories.productId,
    name: accessories.name,
    game: accessories.game,
    type: accessories.type,
    price: Number(accessories.price) || 0,
    imageUrl: accessories.imageUrl ?? null,
    quantity: accessories.quantity ?? 0,
    description: accessories.description ?? "",
  };
}
