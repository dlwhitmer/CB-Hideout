import { db } from "../../../../lib/db/db";
import { DetailPageParams } from "../../../../types/route-params";
import { lorcanaSingles } from "../../../../lib/db/schema";
import { eq } from "drizzle-orm";
import LorcanaSinglesDisplayPage from "../../../components/lorcana/singles/detail/lorcanasinglesdisplaypage";

export default async function LorcanaSingleDetailPage({
  params,
}: DetailPageParams) {
  const p = await params;
  const id = Number(p.id);

  const card = await db
    .select()
    .from(lorcanaSingles)
    .where(eq(lorcanaSingles.id, Number(id)));

  const product = card[0];
  if (!product) {
    return <div>Card not found. ID: {id}</div>;
  }

  return (
    <div className="min-h-screen h-auto bg-[url('/images/backgrounds/magic-bg3.webp')] bg-no-repeat bg-text[100%_100%]">
      <main className="flex flex-col items-center justify-center min-h-screen py-2">
        <LorcanaSinglesDisplayPage product={product} />
      </main>
    </div>
  );
}
