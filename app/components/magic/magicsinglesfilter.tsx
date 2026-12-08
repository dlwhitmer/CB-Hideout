import Link from "next/link";

export default function MagicSinglesFilter() {
  return (
    <div className="flex flex-col gap-1">
      <section className="pt-2">
        {/* PRICE FILTER */}
        <div className="relative group">
          <div className="filters">
            <span>Sort by Price</span>
            <span className="text-[10px] ml-2">▶</span>
          </div>

          {/* SUB MENU */}
          <div
            className="
            magic-sub
            "
          >
            <Link
              href="/magic/singles?minPrice=0.01&maxPrice=9.99"
              className="product-links game-panel"
            >
              $0.01 - $9.99
            </Link>
            <Link
              href="/magic/singles?minPrice=10&maxPrice=29.99"
              className="product-links game-panel"
            >
              $10 - $29.99
            </Link>
            <Link
              href="/magic/singles?minPrice=30&maxPrice=49.99"
              className="product-links game-panel"
            >
              $30 - $49.99
            </Link>
            <Link
              href="/magic/singles?minPrice=50&maxPrice=99.99"
              className="product-links game-panel"
            >
              $50 - $99.99
            </Link>
            <Link
              href="/magic/singles?minPrice=100&maxPrice=249.99"
              className="product-links game-panel"
            >
              $100 - $249.99
            </Link>
            <Link
              href="/magic/singles?minPrice=250"
              className="product-links game-panel"
            >
              $250+
            </Link>
          </div>
        </div>
      </section>
      <section>
        {/* TYPELINE FILTER */}
        <div className="relative group">
          <div className="filters">
            <span>Type Line</span>
            <span className="text-xs ml-2">▶</span>
          </div>

          {/* magic-subMENU */}
          <div
            className="magic-sub
      "
          >
            <Link
              href="/magic/singles?typeLine=creature"
              className="product-links game-panel"
            >
              Creature
            </Link>
            <Link
              href="/magic/singles?typeLine=instant"
              className="product-links game-panel"
            >
              Instant
            </Link>
            <Link
              href="/magic/singles?typeLine=sorcery"
              className="product-links game-panel"
            >
              Sorcery
            </Link>
            <Link
              href="/magic/singles?typeLine=artifact"
              className="product-links game-panel"
            >
              Artifact
            </Link>
            <Link
              href="/magic/singles?typeLine=enchantment"
              className="product-links game-panel"
            >
              Enchantment
            </Link>
            <Link
              href="/magic/singles?typeLine=planeswalker"
              className="product-links game-panel"
            >
              Plains Walker
            </Link>
            <Link
              href="/magic/singles?typeLine=land"
              className="product-links game-panel"
            >
              Land
            </Link>
            <Link
              href="/magic/singles?typeLine=battle"
              className="product-links game-panel"
            >
              Battle
            </Link>
            <Link
              href="/magic/singles?typeLine=tribal"
              className="product-links game-panel"
            >
              Tribal
            </Link>
          </div>
        </div>
      </section>

      <section>
        {/* COLOR FILTER */}
        <div className="relative group">
          <div className="filters">
            <span>Color</span>
            <span className="text-xs ml-2">▶</span>
          </div>

          {/* magic-subMENU */}
          <div
            className="
            magic-sub
      "
          >
            <Link
              href="/magic/singles?colors=W"
              className="product-links game-panel"
            >
              White
            </Link>
            <Link
              href="/magic/singles?colors=U"
              className="product-links game-panel"
            >
              Blue
            </Link>
            <Link
              href="/magic/singles?colors=R"
              className="product-links game-panel"
            >
              Red
            </Link>
            <Link
              href="/magic/singles?colors=G"
              className="product-links game-panel"
            >
              Green
            </Link>
            <Link
              href="/magic/singles?colors=B"
              className="product-links game-panel"
            >
              Black
            </Link>
          </div>
        </div>
      </section>

      <section>
        {/* RARITY FILTER */}
        <div className="relative group">
          <div className="filters">
            <span>Rarity</span>
            <span className="text-xs ml-2">▶</span>
          </div>

          {/* magic-subMENU */}
          <div
            className="
            magic-sub
      "
          >
            <Link
              href="/magic/singles?rarity=common"
              className="product-links game-panel"
            >
              Common
            </Link>

            <Link
              href="/magic/singles?rarity=uncommon"
              className="product-links game-panel"
            >
              Uncommon
            </Link>

            <Link
              href="/magic/singles?rarity=rare"
              className="product-links game-panel"
            >
              Rare
            </Link>

            <Link
              href="/magic/singles?rarity=mythic"
              className="product-links game-panel"
            >
              Mythic Rare
            </Link>
          </div>
        </div>
      </section>

      <section>
        {/* FINISHES FILTER */}
        <div className="relative group">
          <div className="filters">
            <span>Finishes</span>
            <span className="text-xs ml-2">▶</span>
          </div>

          {/* magic-subMENU */}
          <div
            className="
           magic-sub
      "
          >
            <Link
              href="/magic/singles?finishes=nonfoil"
              className="product-links game-panel"
            >
              Nonfoil
            </Link>

            <Link
              href="/magic/singles?finishes=foil"
              className="product-links game-panel"
            >
              Foil
            </Link>

            <Link
              href="/magic/singles?finishes=etched"
              className="product-links game-panel"
            >
              Etched Foil
            </Link>
          </div>
        </div>
      </section>

      <section>
        {/* FINISHES FILTER */}
        <div className="relative group">
          <div className="filters">
            <span>Card Condition</span>
            <span className="text-xs ml-2">▶</span>
          </div>

          {/* magic-subMENU */}
          <div
            className="
            magic-sub
      "
          >
            <Link
              href="/magic/singles?condition=nm"
              className="product-links game-panel"
            >
              Near Mint
            </Link>

            <Link
              href="/magic/singles?condition=lp"
              className="product-links game-panel"
            >
              Lightly Played
            </Link>

            <Link
              href="/magic/singles?condition=mp"
              className="product-links game-panel"
            >
              Moderately Played
            </Link>
            <Link
              href="/magic/singles?condition=hp"
              className="product-links game-panel"
            >
              Heavily Played
            </Link>
            <Link
              href="/magic/singles?condition=dmg"
              className="product-links game-panel"
            >
              Damaged
            </Link>
          </div>
        </div>
      </section>
    
      <section>
        {/* FINISHES FILTER */}
        <div className="relative group">
          <div className="filters">
            <span>Format Legality</span>
            <span className="text-xs ml-2">▶</span>
          </div>

          {/* magic-subMENU */}
          <div
            className="
       magic-sub
      "
          >
            <Link
              href="/magic/singles?legalities=standard"
              className="product-links game-panel"
            >
              Standard
            </Link>

            <Link
              href="/magic/singles?legalities=future"
              className="product-links game-panel"
            >
              Future
            </Link>

            <Link
              href="/magic/singles?legalities=historic"
              className="product-links game-panel"
            >
              Historic
            </Link>
            <Link
              href="/magic/singles?legalities=timeless"
              className="product-links game-panel"
            >
              Timeless
            </Link>
            <Link
              href="/magic/singles?legalities=gladiator"
              className="product-links game-panel"
            >
              Gladiator
            </Link>
            <Link
              href="/magic/singles?legalities=modern"
              className="product-links game-panel"
            >
              Modern
            </Link>

            <Link
              href="/magic/singles?legalities=legacy"
              className="product-links game-panel"
            >
              Legacy
            </Link>

            <Link
              href="/magic/singles?legalities=pauper"
              className="product-links game-panel"
            >
              Pauper
            </Link>
            <Link
              href="/magic/singles?legalities=vintage"
              className="product-links game-panel"
            >
              Vintage
            </Link>
            <Link
              href="/magic/singles?legalities=penny"
              className="product-links game-panel"
            >
              Penny
            </Link>
            <Link
              href="/magic/singles?legalities=commander"
              className="product-links game-panel"
            >
              Commander
            </Link>

            <Link
              href="/magic/singles?legalities=oathbreaker"
              className="product-links game-panel"
            >
              Oathbreaker
            </Link>

            <Link
              href="/magic/singles?legalities=standardbrawl"
              className="product-links game-panel"
            >
              Standard Brawl
            </Link>
            <Link
              href="/magic/singles?legalities=brawl"
              className="product-links game-panel"
            >
              Brawl
            </Link>
            <Link
              href="/magic/singles?legalities=competitivebrawl"
              className="product-links game-panel"
            >
              Competitive Brawl
            </Link>
            <Link
              href="/magic/singles?legalities=alchemy"
              className="product-links game-panel"
            >
              Alchemy
            </Link>

            <Link
              href="/magic/singles?legalities=paupercommander"
              className="product-links game-panel"
            >
              Pauper Commander
            </Link>

            <Link
              href="/magic/singles?legalities=duel"
              className="product-links game-panel"
            >
              Duel
            </Link>
            <Link
              href="/magic/singles?legalities=oldschool"
              className="product-links game-panel"
            >
              Old School
            </Link>
            <Link
              href="/magic/singles?legalities=prenodern"
              className="product-links game-panel"
            >
              Pre-Modern
            </Link>
            <Link
              href="/magic/singles?legalities=predh"
              className="product-links game-panel"
            >
              Predh
            </Link>
            <Link
              href="/magic/singles?legalities=tlr"
              className="product-links game-panel"
            >
              TLR
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
