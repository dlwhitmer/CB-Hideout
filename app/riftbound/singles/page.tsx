
import RefreshButton from "../../refreshbtn";
import Link from "next/link";



import { headers } from "next/headers";
export const dynamic = "force-dynamic";

type SearchParams = {
  page?: string;
  type?: string;
  rarity?: string;
  domains:string;

  search?: string;
};

export default async function RiftBoundProductsPage(props: {
  searchParams: Promise<SearchParams>;
}) {
  // Next.js 16: searchParams is a Promise
  const sp = await props.searchParams;

  const search = sp.search ?? "";
  const page = parseInt(sp.page ?? "1");
  const type = sp.type ?? "";
  const rarity = sp.rarity ?? "";
  const domains=sp.domains ?? "";


  // Next.js 16: headers() is a Promise
  const h = await headers();
  const host = h.get("host");
  const protocol = process.env.NODE_ENV === "development" ? "http" : "https";
  const baseUrl = `${protocol}://${host}`;
  const params = new URLSearchParams();
  params.set("page", page.toString());
  if (search) params.set("search", search);
  if (type) params.set("cardType", type);
  if (rarity) params.set("rarity", rarity);
  if (domains) params.set("domains", domains);


  const response = await fetch(
    `${baseUrl}/api/riftbound/singles/list?${params.toString()}`,
    { cache: "no-store" },
  );
  console.log("API status:", response.status);
  console.log("API content type:", response.headers.get("content-type"));

  const responseText = await response.text();
  console.log("API response:", responseText.slice(0, 500));

  const data = JSON.parse(responseText);
  const singles = data.data ?? [];
  const totalPages = Math.ceil(data.total / data.pageSize);
  
  return (
    <div className=" theme-riftbound game-page min-h-screen">
      <div className="mx-auto max-w-[1600px] px-5 py-6">
        {/* PAGE HEADING */}
       
        <h1 className="mb-2 text-2xl font-bold">Trading Card Singles</h1>

        <div className="grid grid-cols-1 gap-8 md:grid-cols-[250px_minmax(0,1fr)]">
          {/* LEFT FILTER SIDEBAR */}
          <aside className="border-r border-gray-200 pr-5">
            {/* SELLERS */}
            <section className="border-b border-gray-200 pb-5">
              <h2 className="mb-3 text-lg font-bold">Sellers</h2>

              <label className="mb-2 flex items-center gap-2 text-sm">
                <input type="checkbox" className="h-4 w-4" />
                Hideout
              </label>
            </section>

            {/* PRODUCT LINE */}

            <section>
               {/* PRODUCT LINE */}
            <div className="relative group">
              <div className="text-[14px] font-bold flex items-center justify-center w-full px-2 py-2 cursor-pointer hover:text-[#ffca3a]">
                <span>Product Line</span>
                <span className="text-xs ml-2">▶</span>
              </div>

              {/* SUBMENU */}
              <div
                className="
        text-[13px]
        invisible
        opacity-0
        group-hover:visible
        group-hover:opacity-100
        transition-delay-300
        absolute
        left-full
        top-0
        bg-white
        border
        rounded-md
        w-48
        z-50"
              >
                <Link
                  href="/magic/singles"
                  className="block px-4 py-2 text-black font-bold hover:bg-gray-100"
                >
                  Magic the Gathering
                </Link>

                <Link
                  href="/onepiece/singles"
                  className="block px-4 py-2 text-black font-bold hover:bg-gray-100"
                >
                  One Piece
                </Link>

                <Link
                  href="/gundam/singles"                className="block px-4 py-2 text-black font-bold hover:bg-gray-100"
                >
                 Gundam
                </Link>
                <Link
                  href="/lorcana/singles"
                  className="block px-4 py-2 text-black font-bold hover:bg-gray-100"
                >
                 Lorcana
                </Link>
                <Link
                  href="/riftbound/singles"
                  className="block px-4 py-2 text-black font-bold hover:bg-gray-100"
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
               {/* SET CARDS VIEW */}
            <div className="relative group">
              <div className="text-[14px] font-bold flex items-center justify-center w-full px-2 py-2 cursor-pointer hover:text-[#ffca3a]">
                <span>View Set Cards</span>
                <span className="text-xs ml-2">▶</span>
              </div>

              {/* SUBMENU */}
              <div
                className="
        text-[13px]
        invisible
        opacity-0
        group-hover:visible
        group-hover:opacity-100
        transition-delay-300
        absolute
        left-full
        top-0
        bg-white
        border
        rounded-md
        w-48
        z-50"
              >
                <Link
                  href="/magic/cards"
                  className="block px-4 py-2 text-black font-bold hover:bg-gray-100"
                >
                  Magic the Gathering
                </Link>

                <Link
                  href="/onepiece/cards"
                  className="block px-4 py-2 text-black font-bold hover:bg-gray-100"
                >
                  One Piece
                </Link>

                <Link
                  href="/gundam/cards"                className="block px-4 py-2 text-black font-bold hover:bg-gray-100"
                >
                 Gundam
                </Link>
                <Link
                  href="/lorcana/cards"
                  className="block px-4 py-2 text-black font-bold hover:bg-gray-100"
                >
                 Lorcana
                </Link>
                <Link
                  href="/riftbound/cards"
                  className="block px-4 py-2 text-black font-bold hover:bg-gray-100"
                >
                 Riftbound
                </Link>
              </div>
            </div>
            </section>

            {/* MORE FILTERS */}
            <section className="py-5">
              <h2 className="mb-3 text-lg font-bold">Rarity</h2>

              {["Common", "Uncommon", "Rare", "Mythic"].map((rarity) => (
                <label
                  key={rarity}
                  className="mb-3 flex items-center gap-2 text-sm"
                >
                  <input type="checkbox" className="h-4 w-4" />
                  {rarity}
                </label>
              ))}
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
              <div className=" bg-[#ffffff] p-3 rounded-3xl mx-auto w-fit flex justify-center">
                <img
                  src="/products/riftbound/Logo's/RiftBound-Logo1.webp"
                  alt="One Piece"
                  className="w-60 h-auto"
                />
              </div>
              <input
                type="search"
                name="search"
                defaultValue={sp.search ?? ""}
                placeholder="Search cards by name..."
                className="min-w-0 flex-1 rounded-md border border-gray-300 px-4 py-3"
              />

              <button
                type="submit"
                className="flex items-center w-25 h-8  mx-auto border-2 rounded-xl justify-center py-2"
              >
                Search
              </button>
            </form>

            {search && 
            <RefreshButton/>
             }
            <p className="mb-4 text-sm text-gray-500">
              Showing {singles.length} cards
            </p>
            {/* FOUR-COLUMN PRODUCT GRID */}
            <div className="grid grid-cols-2 gap-5 sm:grid-cols-3 xl:grid-cols-4">
              {singles.map((p: any) => (
                <article
                  key={p.id}
                  className="flex flex-col rounded-lg game-card p-3 shadow-sm transition hover:shadow-md"
                >
                  {/* LARGE CARD IMAGE */}
                  <a href={`/riftbound/singles/${p.id}`}>
                    <div className="flex items-center justify-center">
                      <img
                        src={p.imgUrl}
                        alt={p.name}
                        className="h-auto max-h-50 w-full rounded object-contain"
                        loading="lazy"
                      />
                    </div>
                  </a>

                  {/* CARD NAME */}
                  <h2 className="mt-3 min-h-10 text-center text-sm font-semibold">
                    {p.cardName}
                  </h2>
                  <h2 className="min-h-10 text-center text-sm font-semibold">
                    {p.setName}
                  </h2>

                  {/* PRICE */}
                  <p className="mt-1 text-xl font-bold text-gray-900">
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
                      href={`/riftbound/singles/${p.id}`}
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
                  href={`/riftbound/singles?page=${page - 1}`}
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
                  href={`/riftbound/singles?page=${page + 1}`}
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
