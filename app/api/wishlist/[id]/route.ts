import { NextRequest, NextResponse } from "next/server";
import { db } from "../../../../lib/db/db";
import { Wishlist } from "../../../../lib/db/schema";
import { getCurrentUser } from "../../../../lib/auth/getCurrentUser";
import { and, eq } from "drizzle-orm";

export async function PATCH(
  request: NextRequest,
  context: { params: Promise<{ id: string }> },
) {
  try {
    const user = await getCurrentUser();

    if (!user) {
      return NextResponse.json({ error: "Please log in." }, { status: 401 });
    }

    const { id } = await context.params;
  

   

    await db
  .delete(Wishlist)
  .where(
    and(
      eq(Wishlist.id, Number(id)),
      eq(Wishlist.userId, user.id)
    )
  );
    return NextResponse.json({ status: "ok" });
  } catch (error) {
    console.error("Update Wishlist quantity error:", error);

    return NextResponse.json(
      { error: "Could not update quantity." },
      { status: 500 },
    );
  }
}
export async function DELETE(
  request: NextRequest,
  context: { params: Promise<{ id: string }> },
) {
  try {
    const user = await getCurrentUser();

    if (!user) {
      return NextResponse.json({ error: "Please log in." }, { status: 401 });
    }

    const { id } = await context.params;

    await db
      .delete(Wishlist)
      .where(and(eq(Wishlist.id, Number(id)), eq(Wishlist.userId, user.id)));

    return NextResponse.json({ status: "ok" });
  } catch (error) {
    console.error("Remove Wishlist item error:", error);

    return NextResponse.json(
      { error: "Could not remove item." },
      { status: 500 },
    );
  }
}
