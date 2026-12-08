
import { cookies } from "next/headers";
import { db } from "../db/db";
import { Users } from "../db/schema";
import { eq } from "drizzle-orm";

export async function getCurrentUser() {
  const cookieStore = await cookies();
  const userId = cookieStore.get("userId")?.value;

  if (!userId) {
    return null;
  }

  const user = await db
    .select()
    .from(Users)
    .where(eq(Users.id, Number(userId)))
    .limit(1);

  return user[0] ?? null;
}
