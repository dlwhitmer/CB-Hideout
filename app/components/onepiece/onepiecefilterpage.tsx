import Link from "next/link";

export default function OnePieceSinglesFilter() {
  return (
    <section className="onepiece-theme flex flex-col gap-1">
      <section className="pt-1">
        {/* PRICE FILTER */}
        <div className="relative group">
          <div className="filters">
            <span>Sort by Price</span>
            <span className="text-[10px] ml-2">▶</span>
          </div>

          {/* SUB MENU */}
          <div
            className="
          onepiece-sub
      "
          >
            <Link
              href="/onepiece/singles?minPrice=0.01&maxPrice=9.99"
              className="product-links game-panel"
            >
              $0.01 - $9.99
            </Link>
            <Link
              href="/onepiece/singles?minPrice=10&maxPrice=29.99"
              className="product-links game-panel"
            >
              $10 - $29.99
            </Link>
            <Link
              href="/onepiece/singles?minPrice=30&maxPrice=49.99"
              className="product-links game-panel"
            >
              $30 - $49.99
            </Link>
            <Link
              href="/onepiece/singles?minPrice=50&maxPrice=99.99"
              className="product-links game-panel"
            >
              $50 - $99.99
            </Link>
            <Link
              href="/onepiece/singles?minPrice=100&maxPrice=249.99"
              className="product-links game-panel"
            >
              $100 - $249.99
            </Link>
            <Link
              href="/onepiece/singles?minPrice=250"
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
            <span>Card Type</span>
            <span className="text-xs ml-2">▶</span>
          </div>

          {/* onepiece-subMENU */}
          <div
            className="onepiece-sub"
          >
            <Link
              href="/onepiece/singles?cardType=Leader"
              className="product-links game-panel"
            >
              Leader
            </Link>
            <Link
              href="/onepiece/singles?cardType=Character"
              className="product-links game-panel"
            >
              Character
            </Link>
            <Link
              href="/onepiece/singles?cardType=Event"
              className="product-links game-panel"
            >
              Event
            </Link>
            <Link
              href="/onepiece/singles?cardType=Stage"
              className="product-links game-panel"
            >
              Stage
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

          {/* onepiece-subMENU */}
          <div
            className="
            onepiece-sub
      "
          >
            <Link
              href="/onepiece/singles?cardColor=Red"
              className="product-links game-panel"
            >
              Red
            </Link>
            <Link
              href="/onepiece/singles?cardColor=Green"
              className="product-links game-panel"
            >
              Green
            </Link>
            <Link
              href="/onepiece/singles?cardColor=Blue"
              className="product-links game-panel"
            >
              Blue
            </Link>
            <Link
              href="/onepiece/singles?cardColor=Purple"
              className="product-links game-panel"
            >
              Purple
            </Link>
            <Link
              href="/onepiece/singles?cardColor=Black"
              className="product-links game-panel"
            >
              Black
            </Link>
            <Link
              href="/onepiece/singles?cardColor=Yellow"
              className=" text-yellow-400 product-links game-panel"
            >
              Yellow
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

          {/* onepiece-subMENU */}
          <div
            className="
            onepiece-sub
      "
          >
            <Link
              href="/onepiece/singles?Rarity=Leader"
              className="product-links game-panel"
            >
              Leader
            </Link>

            <Link
              href="/onepiece/singles?Rarity=Common"
              className="product-links game-panel"
            >
              Common
            </Link>

            <Link
              href="/onepiece/singles?Rarity=Uncommon"
              className="product-links game-panel"
            >
              Uncommon
            </Link>

            <Link
              href="/onepiece/singles?Rarity=Rare"
              className="product-links game-panel"
            >
              Rare
            </Link>
            <Link
              href="/onepiece/singles?Rarity=Super Rare"
              className="product-links game-panel"
            >
              Super Rare
            </Link>
            <Link
              href="/onepiece/singles?Rarity=Secret Rare"
              className="product-links game-panel"
            >
              Secret Rare
            </Link>
            <Link
              href="/onepiece/singles?Rarity=Special"
              className="product-links game-panel"
            >
              Special
            </Link>
            <Link
              href="/onepiece/singles?Rarity=Treasure Rare"
              className="product-links game-panel"
            >
              Tresure Rare
            </Link>
            <Link
              href="/onepiece/singles?Rarity=Promo"
              className="product-links game-panel"
            >
              Promo
            </Link>
          </div>
        </div>
      </section>

      <section>
        {/* cardCost FILTER */}
        <div className="relative group">
          <div className="filters">
            <span>Card Cost</span>
            <span className="text-xs ml-2">▶</span>
          </div>

          {/* onepiece-subMENU */}
          <div
            className="
            onepiece-sub
            "
          >
            <Link
              href="/onepiece/singles?cardCost=1"
              className="product-links game-panel"
            >
              1
            </Link>

            <Link
              href="/onepiece/singles?cardCost=2"
              className="product-links game-panel"
            >
              2
            </Link>

            <Link
              href="/onepiece/singles?cardCost=3"
              className="product-links game-panel"
            >
              3
            </Link>

            <Link
              href="/onepiece/singles?cardCost=4"
              className="product-links game-panel"
            >
              4
            </Link>
            <Link
              href="/onepiece/singles?cardCost=5"
              className="product-links game-panel"
            >
              5
            </Link>
            <Link
              href="/onepiece/singles?cardCost=6"
              className="product-links game-panel"
            >
              6
            </Link>
            <Link
              href="/onepiece/singles?cardCost=7"
              className="product-links game-panel"
            >
              7
            </Link>
            <Link
              href="/onepiece/singles?cardCost=8"
              className="product-links game-panel"
            >
              8
            </Link>
            <Link
              href="/onepiece/singles?cardCost=9"
              className="product-links game-panel"
            >
              9
            </Link>
            <Link
              href="/onepiece/singles?cardCost=10"
              className="product-links game-panel"
            >
              10
            </Link>
          </div>
        </div>
      </section>
      <section>
        {/* cardPower FILTER */}
        <div className="relative group">
          <div className="filters">
            <span>Card Power</span>
            <span className="text-xs ml-2">▶</span>
          </div>

          {/* onepiece-subMENU */}
          <div
            className="
            onepiece-sub
            "
          >
            <Link
              href="/onepiece/singles?cardPower=1"
              className="product-links game-panel"
            >
              1
            </Link>

            <Link
              href="/onepiece/singles?cardPower=2"
              className="product-links game-panel"
            >
              2
            </Link>

            <Link
              href="/onepiece/singles?cardPower=3"
              className="product-links game-panel"
            >
              3
            </Link>

            <Link
              href="/onepiece/singles?cardPower=4"
              className="product-links game-panel"
            >
              4
            </Link>
            <Link
              href="/onepiece/singles?cardPower=5"
              className="product-links game-panel"
            >
              5
            </Link>
            <Link
              href="/onepiece/singles?cardPower=6"
              className="product-links game-panel"
            >
              6
            </Link>
            <Link
              href="/onepiece/singles?cardPower=7"
              className="product-links game-panel"
            >
              7
            </Link>
            <Link
              href="/onepiece/singles?cardPower=8"
              className="product-links game-panel"
            >
              8
            </Link>
            <Link
              href="/onepiece/singles?cardPower=9"
              className="product-links game-panel"
            >
              9
            </Link>
            <Link
              href="/onepiece/singles?cardPower=10"
              className="product-links game-panel"
            >
              10
            </Link>
          </div>
        </div>
      </section>

      <section>
        {/* cardCost FILTER */}
        <div className="relative group">
          <div className="filters">
            <span>Counter Amount</span>
            <span className="text-xs ml-2">▶</span>
          </div>

          {/* onepiece-subMENU */}
          <div
            className="
            onepiece-sub
      "
          >
            <Link
              href="/onepiece/singles?minCounterAmt=1&maxCounterAmt=1000"
              className="product-links game-panel game-panel"
            >
              1 to 1000
            </Link>

            <Link
              href="/onepiece/singles?minCounterAmt=1001&maxCounterAmt=2000"
              className="product-links game-panel"
            >
              1001 to 2000
            </Link>
            <Link
              href="/onepiece/singles?minCounterAmt=2001&maxCounterAmt=3000"
              className="product-links game-panel"
            >
              2001 to 3000
            </Link>
            <Link
              href="/onepiece/singles?counterAmtNone=true"
              className="product-links game-panel"
            >
              None
            </Link>

          </div>
        </div>
      </section>
      <section>
        {/* cardCost FILTER */}
        <div className="relative group">
          <div className="filters">
            <span>Attribute</span>
            <span className="text-xs ml-2">▶</span>
          </div>

          {/* onepiece-subMENU */}
          <div
            className="
       onepiece-sub
      "
          >
            <Link
              href="/onepiece/singles?attribute=Slash"
              className="product-links game-panel"
            >
              Slash
            </Link>

            <Link
              href="/onepiece/singles?attribute=Strike"
              className="product-links game-panel"
            >
              Strike
            </Link>

            <Link
              href="/onepiece/singles?attribute=Special"
              className="product-links game-panel"
            >
              Special
            </Link>
            <Link
              href="/onepiece/singles?attribute=Ranged"
              className="product-links game-panel"
            >
              Ranged
            </Link>
            <Link
              href="/onepiece/singles?attribute=Wisdom"
              className="product-links game-panel"
            >
              Wisdom
            </Link>
            <Link
              href="/onepiece/singles?attribute=Others"
              className="product-links game-panel"
            >
              Others
            </Link>

          </div>
        </div>
      </section>
      <section>
        {/* cardCost FILTER */}
        <div className="relative group">
          <div className="filters">
            <span>Life</span>
            <span className="text-xs ml-2">▶</span>
          </div>

          {/* onepiece-subMENU */}
          <div
            className="
       onepiece-sub
      "
          >
            <Link
              href="/onepiece/singles?life=1"
              className="product-links game-panel"
            >
              1
            </Link>

            <Link
              href="/onepiece/singles?life=2"
              className="product-links game-panel"
            >
              2
            </Link>
            <Link
              href="/onepiece/singles?life=3"
              className="product-links game-panel"
            >
              3
            </Link>

            <Link
              href="/onepiece/singles?life=4"
              className="product-links game-panel"
            >
              4
            </Link>
            <Link
              href="/onepiece/singles?life=5"
              className="product-links game-panel"
            >
              5
            </Link>

            <Link
              href="/onepiece/singles?life=6"
              className="product-links game-panel"
            >
              6
            </Link>
            <Link
              href="/onepiece/singles?life=7"
              className="product-links game-panel"
            >
              7
            </Link>

            <Link
              href="/onepiece/singles?life=8"
              className="product-links game-panel"
            >
              8
            </Link>
            <Link
              href="/onepiece/singles?life=9"
              className="product-links game-panel"
            >
              9
            </Link>

            <Link
              href="/onepiece/singles?life=10"
              className="product-links game-panel"
            >
              10
            </Link>
          </div>
        </div>
      </section>
    </section>
  );
}
