import { InsertGundamPrice } from "../db/schema";

export function mapGundamPricesToDB(price: any):InsertGundamPrice{
    return{
        cardId:price.card_id,
        printing:price.printing,
        marketPrice:price.market_price,
        marketPriceAsOf:price.market_price_as_of,
        lowPrice:price.low_price,
        medianPrice:price.median_price,
        lowestWithShipping:price.lowest_with_shipping,
        buylistPrice:price.buylist_price,
        priceChange24h:price.price_change_24h,
        priceChange7d:price.price_change_7d,
        priceChange30d:price.price_change_30d,
        lastUpdatedAt:price.last_updated_at,
    }
}