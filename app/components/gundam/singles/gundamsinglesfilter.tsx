import Link from "next/link";

export default function GundamSinglesFilter() {
  return (
    <section className="gundam-theme flex flex-col gap-1">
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
          gundam-sub
      "
          >
            <Link
              href="/gundam/singles?minPrice=0.01&maxPrice=9.99"
              className="product-links game-panel"
            >
              $0.01 - $9.99
            </Link>
            <Link
              href="/gundam/singles?minPrice=10&maxPrice=29.99"
              className="product-links game-panel"
            >
              $10 - $29.99
            </Link>
            <Link
              href="/gundam/singles?minPrice=30&maxPrice=49.99"
              className="product-links game-panel"
            >
              $30 - $49.99
            </Link>
            <Link
              href="/gundam/singles?minPrice=50&maxPrice=99.99"
              className="product-links game-panel"
            >
              $50 - $99.99
            </Link>
            <Link
              href="/gundam/singles?minPrice=100&maxPrice=249.99"
              className="product-links game-panel"
            >
              $100 - $249.99
            </Link>
            <Link
              href="/gundam/singles?minPrice=250"
              className="product-links game-panel"
            >
              $250+
            </Link>
          </div>
        </div>
      </section>

      <section>
        <div className="relative group">
          <div className="filters">
            <span>Card Type</span>
            <span className="text-[10px] ml-2">▶</span>
          </div>

          {/* SUB MENU */}
          <div className="gundam-sub">
            <Link
              href="/gundam/singles?cardType=UNIT"
              className="product-links game-panel"
            >
              UNIT
            </Link>
            <Link
              href="/gundam/singles?cardType=PILOT"
              className="product-links game-panel"
            >
              PILOT
            </Link>
            <Link
              href="/gundam/singles?cardType=COMMAND"
              className="product-links game-panel"
            >
              COMMAND
            </Link>
            <Link
              href="/gundam/singles?cardType=BASE"
              className="product-links game-panel"
            >
              BASE
            </Link>
            <Link
              href="/gundam/singles?cardType=RESOURCE"
              className="product-links game-panel"
            >
              RESOURCE
            </Link>
            <Link
              href="/gundam/singles?cardType=EX BASE"
              className="product-links game-panel"
            >
              EX BASE
            </Link>
            <Link
              href="/gundam/singles?cardType=EX RESOURCE"
              className="product-links game-panel"
            >
              EX RESOURCE
            </Link>
            <Link
              href="/gundam/singles?cardType=EX TOKEN"
              className="product-links game-panel"
            >
              TOKEN
            </Link>
          </div>
        </div>
      </section>
      <section>
        {/* PRICE FILTER */}
        <div className="relative group">
          <div className="filters">
            <span>Card Color</span>
            <span className="text-[10px] ml-2">▶</span>
          </div>

          {/* SUB MENU */}
          <div
            className="
          gundam-sub
      "
          >
            <Link
              href="/gundam/singles?color=Blue"
              className="product-links game-panel"
            >
              Blue
            </Link>
            <Link
              href="/gundam/singles?color=Green"
              className="product-links game-panel"
            >
              Green
            </Link>
            <Link
              href="/gundam/singles?color=Red"
              className="product-links game-panel"
            >
              Red
            </Link>
            <Link
              href="/gundam/singles?color=White"
              className="product-links game-panel"
            >
              White
            </Link>
            <Link
              href="/gundam/singles?color=Purple"
              className="product-links game-panel"
            >
              Purple
            </Link>
          </div>
        </div>
      </section>

      <section>
        <div className="relative group">
          <div className="filters">
            <span>Rarity</span>
            <span className="text-[10px] ml-2">▶</span>
          </div>

          {/* FIRST MENU */}
          <div className="gundam-sub">
            {/* COMMON */}
            <div className="relative group/common">
              <div className="product-links game-panel flex justify-between">
                <span>Common</span>
                <span className="text-xs ml-2">▶</span>
              </div>

              {/* SECOND MENU */}
              <div className="gundam-sub-level">
                <Link href="/gundam/singles?rarity=C">Common</Link>
                <Link href="/gundam/singles?rarity=C%2B">Common +</Link>
                <Link href="/gundam/singles?rarity=C%2B%2B">Common ++</Link>
              </div>
            </div>

            <div className="relative group/common">
              <div className="product-links game-panel flex justify-between">
                <span>Uncommon</span>
                <span className="text-xs ml-2">▶</span>
              </div>

              {/* SECOND MENU */}
              <div className="gundam-sub-level">
                <Link href="/gundam/singles?rarity=U">Uncommon</Link>
                <Link href="/gundam/singles?rarity=U%2B">Uncommon +</Link>
                <Link href="/gundam/singles?rarity=U%2B%2B">Uncommon ++</Link>
              </div>
            </div>
            <div className="relative group/common">
              <div className="product-links game-panel flex justify-between">
                <span>Rare</span>
                <span className="text-xs ml-2">▶</span>
              </div>

              {/* SECOND MENU */}
              <div className="gundam-sub-level">
                <Link href="/gundam/singles?rarity=R">Rare</Link>
                <Link href="/gundam/singles?rarity=R%2B">Rare +</Link>
                <Link href="/gundam/singles?rarity=R%2B%2B">Rare ++</Link>
              </div>
            </div>
            <div className="relative group/common">
              <div className="product-links game-panel flex justify-between">
                <span>Legend Rare</span>
                <span className="text-xs ml-2">▶</span>
              </div>

              {/* SECOND MENU */}
              <div className="gundam-sub-level">
                <Link href="/gundam/singles?rarity=LR">Legend Rare</Link>
                <Link href="/gundam/singles?rarity=LR%2B">Legend Rare +</Link>
                <Link href="/gundam/singles?rarity=LR%2B%2B">Legend Rare ++</Link>
              </div>
            </div>
            <div className="relative group/common">
              <div className="product-links game-panel flex justify-between">
                <span>Promo</span>
                <span className="text-xs ml-2">▶</span>
              </div>

              {/* SECOND MENU */}
              <div className="gundam-sub-level">
                <Link href="/gundam/singles?rarity=P">Promo</Link>
                <Link href="/gundam/singles?rarity=P%2B">Promo +</Link>
                <Link href="/gundam/singles?rarity=P%2B%2B">Promo ++</Link>
              </div>
            </div>
          </div>
        </div>
      </section>

    </section>
  );
}
