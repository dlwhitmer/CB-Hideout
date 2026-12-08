import Link from "next/link";
import ProductGameFilter from "../components/products/productgamefilter";

const magicProducts = [
  "/products/Magic/products/magic1.webp",
  "/products/Magic/products/magic2.webp",
  "/products/Magic/products/magic3.webp",
  "/products/Magic/products/magic4.webp",
  "/products/Magic/products/magicmat1.webp",
  "/products/Magic/products/magicmat2.webp",
  "/products/Magic/products/magicmat3.webp",
  "/products/Magic/products/Secrets_of_Strixhaven_pack1.webp",
  "/products/Magic/products/Secrets_of_Strixhaven_pack2.webp",
  "/products/Magic/products/Secrets_of_Strixhaven_pack3.webp",
  "/products/Magic/products/Secrets_of_Strixhaven_play_booster.webp",
];
const gundamProducts = [
  "/products/Gundam/products/gundam1.webp",
  "/products/Gundam/products/gundam2.webp",
  "/products/Gundam/products/gundam3.webp",
  "/products/Gundam/products/gundam4.webp",
  "/products/Gundam/products/gundam5.webp",
  "/products/Gundam/products/gundam6.webp",
  "/products/Gundam/products/gundam7.webp",
];

const lorcanaProducts = [
  "/products/Lorcana/products/lorcana1.webp",
  "/products/Lorcana/products/lorcana2.webp",
  "/products/Lorcana/products/lorcana3.webp",
  "/products/Lorcana/products/lorcana4.webp",
  "/products/Lorcana/products/lorcana5.webp",
  "/products/Lorcana/products/lorcana6.webp",
];
const onepieceProducts = [
  "/products/OnePiece/products/onepiece1.webp",
  "/products/OnePiece/products/onepiece2.webp",
  "/products/OnePiece/products/onepiece3.webp",
  "/products/OnePiece/products/onepiece4.webp",
  "/products/OnePiece/products/onepiece5.webp",
];

const riftboundProducts = [
  "/products/RiftBound/products/riftbound1.webp",
  "/products/RiftBound/products/riftbound2.webp",
  "/products/RiftBound/products/riftbound3.webp",
];

export default async function ProductsPage({
  searchParams,
}: {
  searchParams: Promise<{ game?: string }>;
}) {
  const { game } = await searchParams;

  const selectedProducts =
    game === "Magic"
      ? magicProducts
      : game === "Gundam"
        ? gundamProducts
        : game === "Lorcana"
          ? lorcanaProducts
          : game === "One Piece"
            ? onepieceProducts
            : game === "Riftbound"
              ? riftboundProducts
              : gundamProducts;

  const selectedGame = game || "Gundam";
  return (
    <div className="theme-gundam game-page min-h-screen">
      <div className="mx-auto max-w-[1600px] px-5 py-6">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-[250px_minmax(0,1fr)]">
          {/* LEFT SIDEBAR */}
          <aside className="border-r border-gray-200 pr-5">
            {/* PRODUCT LINE */}

            <section>
              {/* PRODUCT LINE */}
              <div className="relative group">
                <div className="text-[14px] font-bold flex items-center justify-center w-full px-2 py-2 cursor-pointer game-prod-view">
                  <span>Shop Single Cards</span>
                  <span className="text-xs ml-2">▶</span>
                </div>

                {/* SUBMENU */}
                <div
                  className="
       gundam-sub"
                >
                  <Link
                    href="/magic/singles"
                    className="product-links game-panel"
                  >
                    Magic
                  </Link>

                  <Link
                    href="/onepiece/singles"
                    className="product-links game-panel"
                  >
                    One Piece
                  </Link>

                  <Link
                    href="/gundam/singles"
                    className="product-links game-panel"
                  >
                    Gundam
                  </Link>
                  <Link
                    href="/lorcana/singles"
                    className="product-links game-panel"
                  >
                    Lorcana
                  </Link>
                  <Link
                    href="/riftbound/singles"
                    className="product-links game-panel"
                  >
                    Riftbound
                  </Link>
                </div>
              </div>
            </section>

            <section>
              {/* PRODUCT LINE */}
              <div className="relative group">
                <div className="text-[14px] font-bold flex items-center justify-center w-full px-2 py-2 cursor-pointer game-prod-view">
                  <span>View Set Cards</span>
                  <span className="text-xs ml-2">▶</span>
                </div>

                {/* SUBMENU */}
                <div
                  className="
        gundam-sub"
                >
                  <Link
                    href="/magic/cards"
                    className="product-links game-panel"
                  >
                    Magic
                  </Link>

                  <Link
                    href="/onepiece/cards"
                    className="product-links game-panel"
                  >
                    One Piece
                  </Link>

                  <Link
                    href="/gundam/cards"
                    className="product-links game-panel"
                  >
                    Gundam
                  </Link>
                  <Link
                    href="/lorcana/cards"
                    className="product-links game-panel"
                  >
                    Lorcana
                  </Link>
                  <Link
                    href="/riftbound/cards"
                    className="product-links game-panel"
                  >
                    Riftbound
                  </Link>
                </div>
              </div>
            </section>

            {/* MORE FILTERS */}
            <div className="border-b-2 game-border pt-2 mb-5 "></div>
            {/* MORE FILTERS */}
            <div className="pb-5">
              <h2 className="filter-options">⬇️ Filter Options ⬇️</h2>
            </div>
            <Link href="/gundam/singles" className="reset-filter">
              Reset Filters
            </Link>
            <section>
              <ProductGameFilter />
            </section>
          </aside>

          {/* RIGHT PRODUCT AREA */}
          <main className="min-w-0">
            {/* GAME FILTERS */}
            <div className="flex flex-wrap gap-3 justify-center mb-6"></div>

            {/* PRODUCT GRID */}
            <div className="grid grid-cols-2 gap-5 sm:grid-cols-3 xl:grid-cols-4">
              {selectedProducts.map((image, index) => (
                <article
                  key={index}
                  className="flex flex-col rounded-lg border-2 game-card p-3 shadow-sm transition hover:shadow-md"
                >
                  <div className="flex justify-center">
                    <img
                      src={image}
                      alt={`${selectedGame} product ${index + 1}`}
                      className="w-full rounded-lg"
                    />
                  </div>

                  <div className="mt-auto pt-3">
                    <p className="text-center font-semibold">
                      {selectedGame} Sealed Product {index + 1}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </main>
        </div>
      </div>
    </div>
  );
}
