import { NextRequest, NextResponse } from "next/server";
import { db } from "../../../../lib/db/db";
import { Cart } from "../../../../lib/db/schema";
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
    const { quantity } = await request.json();

    if (!Number.isInteger(quantity) || quantity < 1) {
      return NextResponse.json({ error: "Invalid quantity." }, { status: 400 });
    }

    await db
      .update(Cart)
      .set({ quantity })
      .where(and(eq(Cart.id, Number(id)), eq(Cart.userId, user.id)));

    return NextResponse.json({ status: "ok" });
  } catch (error) {
    console.error("Update cart quantity error:", error);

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
      .delete(Cart)
      .where(and(eq(Cart.id, Number(id)), eq(Cart.userId, user.id)));

    return NextResponse.json({ status: "ok" });
  } catch (error) {
    console.error("Remove cart item error:", error);

    return NextResponse.json(
      { error: "Could not remove item." },
      { status: 500 },
    );
  }
}
