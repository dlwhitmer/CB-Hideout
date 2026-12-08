import { NextRequest, NextResponse } from "next/server";
import { db } from "../../../lib/db/db";
import { Cart } from "../../../lib/db/schema/cart";
import { magicSingles } from "../../../lib/db/schema";
import { getCurrentUser } from "../../../lib/auth/getCurrentUser";
import { eq } from "drizzle-orm";

export async function POST(request: NextRequest) {
  try {
    const user = await getCurrentUser();

    if (!user) {
      return NextResponse.json(
        { error: "Please log in first." },
        { status: 401 },
      );
    }

    const body = await request.json();

    const { productId, game, quantity, condition, finish } = body;

    if (!productId || !game) {
      return NextResponse.json(
        { error: "Missing product information." },
        { status: 400 },
      );
    }

    await db.insert(Cart).values({
      userId: user.id,
      productId: productId,
      game: game,
      condition: condition || "NM",
      finish: finish || "Normal",
      quantity: quantity || 1,
      addedAt: new Date(),
    });

    return NextResponse.json({ status: "ok" });
  } catch (error) {
    console.error("Add to cart error:", error);

    return NextResponse.json(
      { error: "Could not add item to cart." },
      { status: 500 },
    );
  }
}
// Add GET below POST
export async function GET(request: NextRequest) {
  try {
    const user = await getCurrentUser();

    if (!user) {
      return NextResponse.json(
        { error: "Please log in first." },
        { status: 401 },
      );
    }

    const cartItems = await db
      .select()
      .from(Cart)
      .where(eq(Cart.userId, user.id));

    // ADD THE MAGIC LOOKUP HERE
    const cartItemsWithCards = await Promise.all(
      cartItems.map(async (item) => {
        if (item.game !== "magic") {
          return item;
        }

        const card = await db
          .select({
            name: magicSingles.name,
            imageNormal: magicSingles.imageNormal,
            frontImageNormal: magicSingles.frontImageNormal,
            imageSmall: magicSingles.imageSmall,
            frontImageSmall: magicSingles.frontImageSmall,
            ourPrice: magicSingles.ourPrice,
            ourFoil: magicSingles.ourFoil,
            ourEtched: magicSingles.ourEtched,
          })
          .from(magicSingles)
          .where(eq(magicSingles.scryfallId, item.productId))
          .limit(1);

        const magicCard = card[0];

        const price =
          item.finish === "Foil"
            ? magicCard?.ourFoil
            : item.finish === "Etched"
              ? magicCard?.ourEtched
              : magicCard?.ourPrice;

        return {
          ...item,
          name: magicCard?.name ?? "Magic Card",
          image:
            magicCard?.imageNormal ??
            magicCard?.frontImageNormal ??
            magicCard?.imageSmall ??
            magicCard?.frontImageSmall ??
            null,
          price: price ?? null,
        };
      }),
    );

    // REPLACE your old return with this
    return NextResponse.json({
      cartItems: cartItemsWithCards,
    });
  } catch (error) {
    console.error("Get cart error:", error);

    return NextResponse.json(
      { error: "Could not retrieve cart." },
      { status: 500 },
    );
  }
}
