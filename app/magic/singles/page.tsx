import RefreshButton from "../../refreshbtn";
import Link from "next/link";
import { headers } from "next/headers";
import AddToCartButton from "../../components/AddToCartButton";
import MagicSinglesFilter from "../../components/magic/magicsinglesfilter";
import { magicSingles } from "../../../lib/db/schema/magic_singles";
import AddToWishlistButton from "../../components/AddToWishlistButton";
export const dynamic = "force-dynamic";

type SearchParams = {
  page?: string;
  setType?: string;
  subtype: string;
  typeLine: string;
  rarity?: string;
  color?: string;
  finishes?: string;
  search?: string;
};

export default async function MagicProductsPage(props: {
  searchParams: Promise<SearchParams>;
}) {
  // Next.js 16: searchParams is a Promise
  const sp = await props.searchParams;

  const search = sp.search ?? "";
  const page = parseInt(sp.page ?? "1");
  const typeLine = sp.typeLine ?? "";
  const subtype = sp.subtype ?? "";
  const setType = sp.setType ?? "";
  const rarity = sp.rarity ?? "";
  const color = sp.color ?? "";

  // Next.js 16: headers() is a Promise
  const h = await headers();
  const host = h.get("host");
  const protocol = process.env.NODE_ENV === "development" ? "http" : "https";
  const baseUrl = `${protocol}://${host}`;
  const params = new URLSearchParams();
  params.set("page", page.toString());
  if (search) params.set("search", search);
  if (setType) params.set("cardType", setType);
  if (rarity) params.set("rarity", rarity);
  if (color) params.set("color", color);
  if (typeLine) params.set("typeLine", typeLine);
  if (subtype) params.set("subtype", subtype);

  const response = await fetch(
    `${baseUrl}/api/magic/singles/list?${params.toString()}`,
    { cache: "no-store" },
  );
  console.log("API status:", response.status);
  console.log("API content type:", response.headers.get("content-type"));

  const responseText = await response.text();
  // console.log("API response:", responseText.slice(0, 500));

  const data = JSON.parse(responseText);
  const singles = data.data ?? [];
  const totalPages = Math.ceil(data.total / data.pageSize);
  const currentGame = "magic";

  async function handleAddToCart(card: typeof magicSingles.$inferSelect) {
    const res = await fetch("/api/cart", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        productId: card.scryfallId,
        game: "magic",
        quantity: 1,
        condition: "NM",
        finish: "Normal",
      }),
    });

    const data = await res.json();

    if (!res.ok) {
      alert(data.error || "Failed to add item to cart");
      return;
    }

    alert("Added to cart!");
  }

  return (
    <div className="theme-magic game-page min-h-screen">
      <div className="mx-auto max-w-[1600px] px-5 py-6">
        {/* PAGE HEADING */}
        <div className="grid grid-cols-1 gap-8 md:grid-cols-[250px_minmax(0,1fr)]">
          {/* LEFT FILTER SIDEBAR */}
          <aside className="border-r game-border pr-5">
            {/* PRODUCT LINE */}

            <section>
              {/* PRODUCT LINE */}
              <div className="relative group">
                <div className="text-[16px] game-text font-semibold flex items-center justify-center w-full px-2 py-2 cursor-pointer game-prod-view">
                  <span>Shop Single Cards</span>
                  <span className="text-xs ml-2">▶</span>
                </div>

                {/* SUBMENU */}
                <div
                  className="
        magic-sub"
                >
                  <Link
                    href="/magic/singles"
                    className="product-links game-panel"
                  >
                    Magic the Gathering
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
                  <Link
                    href="/cyberpunk/singles"
                    className="product-links game-panel"
                  >
                   Cyberpunk
                  </Link>
                </div>
              </div>
            </section>

            <section>
              {/* PRODUCT LINE */}
              <div className="relative group">
                <div className="text-[15px] game-text font-semibold flex items-center justify-center w-full px-2 py-2 cursor-pointer game-prod-view">
                  <span>View Cards By Set</span>
                  <span className="text-xs ml-2">▶</span>
                </div>

                {/* SUBMENU */}
                <div
                  className="
        magic-sub"
                >
                  <Link
                    href="/magic/cards"
                    className="product-links game-panel"
                  >
                    Magic the Gathering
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
            <div className="border-b-2 game-border pt-2 mb-5 "></div>
            {/* MORE FILTERS */}
            <div className="pb-5">
              <h2 className="filter-options p-0.75 rounded-xl">⬇️ Filter Options ⬇️</h2>
            </div>
            <Link href="/magic/singles" className="reset-filter">
              Reset Filters
            </Link>
            <section>
              <MagicSinglesFilter />
            </section>
          </aside>

          {/* RIGHT PRODUCT AREA */}
          <main className="min-w-0">
            {/* SEARCH AND SORT */}
            <form
              action="/magic/singles"
              method="GET"
              className=" flex flex-col gap-2"
            >
              <div className=" game-bg p-2 rounded-3xl mx-auto w-fit flex justify-center">
                <img
                  src="/images/Magic-Logo.webp"
                  alt="Magic Logo"
                  className="w-60 h-auto"
                />
              </div>
              <input
                type="search"
                name="search"
                defaultValue={sp.search ?? ""}
                placeholder="Search cards by name..."
                className="placeholder:text-[#fbf2c4] min-w-0 flex-1 game-search rounded-lg border-2 game-border px-4 py-3"
              />

              <button
                type="submit"
                className="flex items-center w-25 h-8 game-search-btn rounded-lg mx-auto border-2 game-border justify-center px-4 py-2"
              >
                Search
              </button>
            </form>

            {search && <RefreshButton />}
            <p className="mb-4 text-base mt-2 text-center game-accent">
              Showing {singles.length} cards
            </p>
            {/* FOUR-COLUMN PRODUCT GRID */}
            <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 md:grid-cols-4">
              {singles.map((p: any) => (
                <article
                  key={p.id}
                  className="flex flex-col rounded-lg border-2 game-border game-card p-3 shadow-sm transition hover:shadow-md"
                >
                  {/* LARGE CARD IMAGE */}
                  <a href={`/magic/singles/${p.id}`}>
                    <div className="flex items-center justify-center">
                      <img
                        src={p.imageSmall || "/placeholder.png"}
                        alt={p.name}
                        className="h-fit rounded object-contain"
                        loading="lazy"
                      />
                    </div>
                  </a>

                  {/* CARD NAME */}
                  <h2 className="mt-3 min-h-10 game-text text-center text-sm font-semibold">
                    {p.name}
                  </h2>
                  <h2 className="min-h-10 game-text text-center text-lg font-semibold">
                    {p.setName}
                  </h2>

                  {/* PRICE */}
                  <p className="mt-1 text-base font-bold game-accent">
                    $
                    {p.ourPrice != null
                      ? Number(p.ourPrice).toLocaleString("en-US", {
                          style: "currency",
                          currency: "USD",
                        })
                      : " Price unavailable"}
                  </p>

                  {/* PRODUCT ACTIONS */}
                  <div className="mt-auto mx-auto flex flex-col gap-2 pt-2">
                    <a
                      href={`/magic/singles/${p.id}`}
                      className="rounded-md border game-border px-3 py-2 text-center text-sm game-more-info"
                    >
                      More Info
                    </a>
               
                    <AddToWishlistButton productId={p.scryfallId}/>
                    <AddToCartButton productId={p.scryfallId} />
                  </div>
                </article>
              ))}
            </div>
            {/* PAGINATION */}
            <div className="mt-8 flex items-center justify-center gap-4 pb-6">
              {page > 1 && (
                <a
                  href={`/magic/singles?page=${page - 1}`}
                  className="rounded border px-4 py-2 hover:bg-gray-100"
                >
                  Previous
                </a>
              )}

              <span className="text-sm">
                Page {page} of {totalPages || 1}
              </span>

              {page < totalPages && (
                <a
                  href={`/magic/singles?page=${page + 1}`}
                  className="rounded border px-4 py-2 hover:bg-gray-100"
                >
                  Next
                </a>
              )}
            </div>
          </main>
        </div>
      </div>
    </div>
  );
}
