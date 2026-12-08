import { db } from "../../../../lib/db/db";
import { DetailPageParams } from "../../../../types/route-params";
import { onePieceSingles } from "../../../../lib/db/schema";
import { eq } from "drizzle-orm";
import OnePieceSinglesDisplay from "../../../components/onepiece/singles/detail/onepiecesinglesdisplaypage";

export default async function OnePieceSingleDetailPage({
  params,
}: DetailPageParams) {
  const p = await params;
  const id = Number(p.id);

  const card = await db
    .select()
    .from(onePieceSingles)
    .where(eq(onePieceSingles.id, Number(id)));

  const product = card[0];
  if (!product) {
    return <div>Card not found. ID: {id}</div>;
  }

  return (
    <div className="min-h-screen h-auto bg-[url('/images/backgrounds/magic-bg3.webp')] bg-no-repeat bg-text[100%_100%]">
      <main className="flex flex-col items-center justify-center min-h-screen py-2">
        <OnePieceSinglesDisplay product={product} />
      </main>
    </div>
  );
}
