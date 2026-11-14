import { InsertGundamSearch } from "../db/schema/gundam_search";

export function mapGundamSearchToDB(search:any):InsertGundamSearch{
    return{
        productId: search.product_id,
        name:search.name,
        groupId:search.group_id,
        setName:search.set_name,
        cardNumber:search.card_number,
        rarity:search.rarity,
        imageUrl:search.image_url,
        url:search.url,
        cardId:search.card_id,
        artist:search.artist,
        game:search.game,
        market:search.market,
        printing:search.printing,
        gameData:search.game_date,
        character:search.character,
        varientPremium:search.varient_premium,
        attribution:search.attribution,
        tickermintUrl:search.tickermint_url,
    }
}