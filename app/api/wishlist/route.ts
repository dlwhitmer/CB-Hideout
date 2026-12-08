import { NextRequest, NextResponse } from "next/server";
import { db } from "../../../lib/db/db";
import { Wishlist } from "../../../lib/db/schema";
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

    const { productId, game } = body;

    if (!productId || !game) {
      return NextResponse.json(
        { error: "Missing product information." },
        { status: 400 },
      );
    }

    await db.insert(Wishlist).values({
      userId: user.id,
      productId: productId,
      game: game,
      createdAt: new Date().toISOString(),
    });

    return NextResponse.json({ status: "ok" });
  } catch (error) {
    console.error("Add to Wishlist error:", error);

    return NextResponse.json(
      { error: "Could not add item to Wishlist." },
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

    const WishListItems = await db
      .select()
      .from(Wishlist)
      .where(eq(Wishlist.userId, user.id));

    // ADD THE MAGIC LOOKUP HERE
    const WishListItemsWithCards = await Promise.all(
      WishListItems.map(async (item) => {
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
          })
          .from(magicSingles)
          .where(eq(magicSingles.scryfallId, item.productId))
          .limit(1);

        const magicCard = card[0];

        return {
          ...item,
          name: magicCard?.name ?? "Magic Card",
          image:
            magicCard?.imageNormal ??
            magicCard?.frontImageNormal ??
            magicCard?.imageSmall ??
            magicCard?.frontImageSmall ??
            null,
          price: magicCard?.ourPrice ?? null,
        };
      }),
    );

    // REPLACE your old return with this
    return NextResponse.json({
      wishlistItems: WishListItemsWithCards,
    });
  } catch (error) {
    console.error("Get Wishlist error:", error);

    return NextResponse.json(
      { error: "Could not retrieve Wishlist." },
      { status: 500 },
    );
  }
}
