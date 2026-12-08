import RefreshButton from "../../refreshbtn";
import GundamSinglesFilter from "../../components/gundam/singles/gundamsinglesfilter";
import Link from "next/link";
import { headers } from "next/headers";
export const dynamic = "force-dynamic";

type SearchParams = {
  page?: string;
  cardType?: string;
  rarity?: string;
  setId?: string;
  color?: string;
  trait?: string;
  hp?: string;
  ap?: string;
  cost?: string;
  level: string;
  counterAmount?: number;
  cardPower?: string;
  attribute?: string;
  life?: number;
  condition?: string;
  ourOnePrice?: string;
  search?: string;
};

export default async function GundamProductsPage(props: {
  searchParams: Promise<SearchParams>;
}) {
  // Next.js 16: searchParams is a Promise
  const sp = await props.searchParams;

  const search = sp.search ?? "";
  const page = parseInt(sp.page ?? "1");
  const cardType = sp.cardType ?? "";
  const rarity = sp.rarity ?? "";
  const color = sp.color ?? "";
  const cost = sp.cost ?? "";
  const hp = sp.hp ?? "";
  const ap = sp.ap ?? "";
  const level = sp.level ?? "";
  const cardPower = sp.cardPower ?? "";
  const counterAmount = sp.counterAmount ?? null;
  const attribute = sp.attribute ?? "";
  const life = sp.life ?? null;
  const trait = sp.trait ?? "";

  // Next.js 16: headers() is a Promise
  const h = await headers();
  const host = h.get("host");
  const protocol = process.env.NODE_ENV === "development" ? "http" : "https";
  const baseUrl = `${protocol}://${host}`;
  const params = new URLSearchParams();
  params.set("page", page.toString());
  if (search) params.set("search", search);
  if (cardType) params.set("cardType", cardType);
  if (rarity) params.set("rarity", rarity);
  if (color) params.set("color", color);
  if (cost) params.set("cost", cost);
  if (hp) params.set("hp", hp);
  if (ap) params.set("ap", ap);
  if (trait) params.set("trait", trait);
  if (level) params.set("level", level);
  if (cardPower) params.set("cardPower", cardPower);
  if (counterAmount !== undefined)
    params.set("counterAmount", String(counterAmount));
  if (attribute) params.set("attribute", attribute);
  if (life !== undefined) params.set("life", String(life));

  const response = await fetch(
    `${baseUrl}/api/gundam/singles/list?${params.toString()}`,
    { cache: "no-store" },
  );
  // console.log("API status:", response.status);
  // console.log("API content type:", response.headers.get("content-type"));

  const responseText = await response.text();
  // console.log("API response:", responseText.slice(0, 500));

  const data = JSON.parse(responseText);
  const singles = data.data ?? [];
  console.log("Singles count:", singles.length);
  console.log("First card:", singles[0]);
  const totalPages = Math.ceil(data.total / data.pageSize);
  const currentGame = "gundam";
  return (
    <div className=" theme-gundam game-page min-h-screen">
      <div className="mx-auto max-w-[1600px] px-5 py-6">
        {/* PAGE HEADING */}
        <div className="grid grid-cols-1 gap-8 md:grid-cols-[250px_minmax(0,1fr)]">
          {/* LEFT FILTER SIDEBAR */}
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
              <GundamSinglesFilter />
            </section>
          </aside>

          {/* RIGHT PRODUCT AREA */}
          <main className="min-w-0">
            {/* SEARCH AND SORT */}
            <form
              action="/gundam/singles"
              method="GET"
              className=" flex flex-col gap-2"
            >
              <div className="p-2 rounded-3xl mx-auto w-fit flex justify-center">
                <img
                  src="/images/gundam-Logo3.webp"
                  alt="Gundam Logo"
                  className="w-60 h-auto rounded-2xl"
                />
              </div>
              <input
                type="search"
                name="search"
                defaultValue={sp.search ?? ""}
                placeholder="Search cards by name..."
                className="min-w-0 text-xl game-search flex-1 rounded-md border game-border px-4 py-3 placeholder:text-[#000] font-semibold"
              />

              <button
                type="submit"
                className="flex items-center w-25 h-8 rounded-xl mx-auto border-2 justify-center px-4 py-2"
              >
                Search
              </button>
            </form>

            {search && <RefreshButton />}
            <p className="mb-4 text-sm">
              Showing {singles.length} cards
            </p>
            {/* FOUR-COLUMN PRODUCT GRID */}
            <div className="grid grid-cols-2 gap-5 sm:grid-cols-3 md:grid-cols-4">
              {singles.map((p: any) => (
                <article
                  key={p.id}
                  className="flex flex-col rounded-lg border-3 game-border game-card p-3 shadow-sm transition hover:shadow-md"
                >
                  {/* LARGE CARD IMAGE */}
                  <a href={`/gundam/singles/${p.productId}`}>
                    <div className="flex items-center justify-center">
                      <img
                        src={`/api/gundam/image?code=${p.productId}`}
                        alt={p.cardName}
                        className="h-auto max-h-50 w-full rounded object-contain"
                        loading="lazy"
                      />
                    </div>
                  </a>

                  {/* CARD NAME */}
                  <h2 className="mt-3 min-h-10 game-text text-center text-lg font-semibold">
                    {p.name}
                  </h2>
                  <h2 className="min-h-10 text-center game-text text-sm font-semibold">
                    {p.setName}
                  </h2>

                  {/* PRICE */}
                  <p className="mt-1 text-base pr-2 pl-2 mx-auto w-fit border-2 game-border font-bold game-accent">
                    {p.marketPrice != null
                      ? Number(p.marketPrice).toLocaleString("en-US", {
                          style: "currency",
                          currency: "USD",
                        })
                      : "Price unavailable"}
                  </p>

                  {/* PRODUCT ACTIONS */}
                  <div className="mt-auto flex flex-col gap-2 pt-2">
                    <a
                      href={`/gundam/singles/${p.productId}`}
                      className="rounded-md border-2 game-border px-3 py-2 text-center text-sm game-more-info"
                    >
                      More Info
                    </a>

                    <button
                      type="button"
                      disabled
                      className="rounded-full game-button px-3 py-2 text-sm font-semibold"
                      title="Cart functionality will be added later"
                    >
                      Add to Cart
                    </button>
                  </div>
                </article>
              ))}
            </div>
            {/* PAGINATION */}
            <div className="mt-8 flex items-center justify-center gap-4 pb-6">
              {page > 1 && (
                <a
                  href={`/gundam/singles?page=${page - 1}`}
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
                  href={`/gundam/singles?page=${page + 1}`}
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
