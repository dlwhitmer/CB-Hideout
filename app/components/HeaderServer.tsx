
import { cookies } from "next/headers";
import HeaderClient from "./HeaderClient";
import { db } from "../../lib/db/db";
import { Users, Cart } from "../../lib/db/schema";
import { eq, sql } from "drizzle-orm";

export default async function HeaderServer() {
  const cookieStore = await cookies();
  const userId = cookieStore.get("userId")?.value;

  let userName: string | null = null;
  let cartCount = 0;

  if (userId) {
    // Get user information
    const user = await db
      .select({
        firstName: Users.firstName,
        lastName: Users.lastName,
      })
      .from(Users)
      .where(eq(Users.id, Number(userId)))
      .limit(1);

    userName = user[0]
      ? `${user[0].firstName ?? ""} ${user[0].lastName ?? ""}`.trim()
      : null;

    // Get total cart quantity
    const result = await db
      .select({
        count: sql<number>`coalesce(sum(${Cart.quantity}), 0)`,
      })
      .from(Cart)
      .where(eq(Cart.userId, Number(userId)));

    cartCount = result[0].count;
  }

  return (
    <HeaderClient
      userName={userName}
      cartCount={cartCount}
    />
  );
}
