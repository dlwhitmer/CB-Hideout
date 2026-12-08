import RefreshButton from "../../refreshbtn";
import Link from "next/link";

import { headers } from "next/headers";
import LorcanaSinglesFilter from "../../components/lorcana/singles/lorcanasinglesfilter";
export const dynamic = "force-dynamic";

type SearchParams = {
  page?: string;
  Type?: string;
  Rarity?: string;
  Color?: string;

  search?: string;
};

export default async function LorcanaProductsPage(props: {
  searchParams: Promise<SearchParams>;
}) {
  // Next.js 16: searchParams is a Promise
  const sp = await props.searchParams;

  const search = sp.search ?? "";
  const page = parseInt(sp.page ?? "1");
  const cardType = sp.Type ?? "";
  const rarity = sp.Rarity ?? "";
  const cardColor = sp.Color ?? "";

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
  if (cardColor) params.set("cardColor", cardColor);

  const response = await fetch(
    `${baseUrl}/api/lorcana/singles/list?${params.toString()}`,
    { cache: "no-store" },
  );
  console.log("API status:", response.status);
  console.log("API content type:", response.headers.get("content-type"));

  const responseText = await response.text();
  console.log("API response:", responseText.slice(0, 500));

  const data = JSON.parse(responseText);
  const singles = data.data ?? [];
  const totalPages = Math.ceil(data.total / data.pageSize);
  const currentGame = "lorcana";
  return (
    <div className="theme-lorcana game-page min-h-screen">
      <div className="mx-auto max-w-[1600px] px-5 py-6">
        {/* PAGE HEADING */}

        

        <div className="grid grid-cols-1 gap-8 md:grid-cols-[250px_minmax(0,1fr)]">
          {/* LEFT FILTER SIDEBAR */}
          <aside className="border-r border-gray-200 pr-5">
            {/* SELLERS */}
          

            {/* PRODUCT LINE */}

            <section>
               {/* PRODUCT LINE */}
            <div className="relative group">
              <div className="text-[14px] font-bold flex items-center justify-center w-full px-2 py-2 cursor-pointer hover:text-[#ffca3a]">
                <span>Shop Single Cards </span>
                <span className="text-xs ml-2">▶</span>
              </div>

              {/* SUBMENU */}
              <div
                className="
                lorc-sub"
              >
                <Link
                  href="/magic/singles"
                  className="product-links"
                >
                  Magic the Gathering
                </Link>

                <Link
                  href="/onepiece/singles"
                  className="product-links"
                >
                  One Piece
                </Link>

                <Link
                  href="/gundam/singles"                
                  className="product-links"
                >
                 Gundam
                </Link>
                <Link
                  href="/lorcana/singles"
                  className="product-links"
                >
                 Lorcana
                </Link>
                <Link
                  href="/riftbound/singles"
                  className="product-links"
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
              <div className="text-[14px] font-bold flex items-center justify-center w-full px-2 py-2 cursor-pointer hover:text-[#ffca3a]">
                <span>Browse Set Cards</span>
                <span className="text-xs ml-2">▶</span>
              </div>

              {/* SUBMENU */}
              <div
                className="
        lorc-sub"
              >
                <Link
                  href="/magic/cards"
                  className="product-links"
                >
                  Magic the Gathering
                </Link>

                <Link
                  href="/onepiece/cards"
                  className="product-links"
                >
                  One Piece
                </Link>

                <Link
                  href="/gundam/cards"                
                  className="product-links"
                >
                 Gundam
                </Link>
                <Link
                  href="/lorcana/cards"
                  className="product-links"
                >
                 Lorcana
                </Link>
                <Link
                  href="/riftbound/cards"
                  className="product-links"
                >
                 Riftbound
                </Link>
              </div>
            </div>
            </section>
     
            {/* MORE FILTERS */}
          <div className="pb-5">
              <h2 className="filter-options">⬇️ Filter Options ⬇️</h2>
            </div>
            <Link href="/gundam/singles" className="reset-filter">
              Reset Filters
            </Link>
            <section>
              <LorcanaSinglesFilter />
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
              <div className="p-3 rounded-3xl mx-auto w-fit flex justify-center">
                <img
                  src="/products/Lorcana/Logo's/Lorcana-Logo.webp"
                  alt="One Piece"
                  className="w-60 h-auto"
                />
              </div>
              <input
                type="search"
                name="search"
                defaultValue={sp.search ?? ""}
                placeholder="Search cards by name..."
                className="min-w-0 flex-1 rounded-md border border-gray-300 px-4 py-3 placeholder-[D6B45C]" 
              />

              <button
                type="submit"
                className="flex items-center w-25 h-8  mx-auto border-2 rounded-xl justify-center py-2"
              >
                Search
              </button>
            </form>
            {search && <RefreshButton />}
            <p className="mb-4 text-sm text-[#D6B45C]">
              Showing {singles.length} cards
            </p>
            {/* FOUR-COLUMN PRODUCT GRID */}
            <div className="grid grid-cols-2 gap-5 sm:grid-cols-3 xl:grid-cols-4">
              {singles.map((p: any) => (
                <article
                  key={p.id}
                  className="flex flex-col rounded-lg border-2 game-card p-3 shadow-sm transition hover:shadow-md"
                >
                    
                  {/* LARGE CARD IMAGE */}
                  <a href={`/lorcana/singles/${p.id}`}>
                    <div className="flex items-center justify-center">
                      <img
                        src={p.Image || "/placeholder.png"}
                        alt={p.Name}
                        className="h-auto max-h-50 w-full rounded object-contain"
                        loading="lazy"
                      />
                    </div>
                  </a>

                  {/* CARD NAME */}
                  <h2 className="mt-3 min-h-10 text-center text-sm font-semibold">
                    {p.Name}
                  </h2>
                  <h2 className="min-h-10 text-center text-sm font-semibold">
                    {p.SetName}
                  </h2>

                  {/* PRICE */}
                  <p className="mt-1 text-xl font-bold text-[#D6B45C]">
                    {p.ourPrice != null
                      ? Number(p.ourPrice).toLocaleString("en-US", {
                          style: "currency",
                          currency: "USD",
                        })
                      : "Price unavailable"}
                  </p>

                  {/* PRODUCT ACTIONS */}
                  <div className="mt-auto flex flex-col gap-2 pt-2">
                    <a
                      href={`/lorcana/singles/${p.id}`}
                      className="rounded-md border border-gray-400 px-3 py-2 text-center text-sm hover:bg-gray-100"
                    >
                      More Info
                    </a>

                    <button
                      type="button"
                      disabled
                      className="rounded-full bg-amber-300 px-3 py-2 text-sm font-semibold text-gray-900 opacity-70"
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
                  href={`/lorcana/singles?page=${page - 1}`}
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
                  href={`/lorcana/singles?page=${page + 1}`}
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
