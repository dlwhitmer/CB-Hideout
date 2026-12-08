import { db } from "../../../../lib/db/db";
import { Addresses } from "../../../../lib/db/schema";
import { getCurrentUser } from "../../../../lib/auth/getCurrentUser";

import { cookies } from "next/headers";
import { eq } from "drizzle-orm";

export async function POST(req: Request) {
  const body = await req.json();
  const user = await getCurrentUser();
  const {
  firstName,
  lastName,
  address,
  apartmentSuite,
  po_box,
  city,
  state,
  zipCode,
  phoneNumber,
  addressType,
  addressLabel,
  country,
} = body;
  if (
    !firstName ||
    !lastName ||
    !address ||
    !city ||
    !state ||
    !zipCode ||
    !addressType ||
    !addressLabel
  ) {
    return Response.json({ error: "Missing fields" }, { status: 400 });
  }
  if (!user) {
    return Response.json({ error: "Not logged in" }, { status: 401 });
  }

  // Insert user
  const result = await db
    .insert(Addresses)
    .values({
      userId: user.id,
      firstName,
      lastName,
      address,
      apartmentSuite: apartmentSuite || null,
      poBox: po_box || null,
      city,
      state,
      zipCode,
      country: country || "USA",
      phoneNumber: phoneNumber || null,
      addressType,
      addressLabel,
      isDefaultShipping: false,
      isDefaultBilling: false,
    })
    .returning();

  const newAddress = result[0];

  // Auto-login after signup
  const cookieStore = await cookies();
  await cookieStore.set("userId", String(user.id), {
    httpOnly: true,
    sameSite: "strict",
    secure: false,
    path: "/",
  });

 return Response.json({
  success: true,
  address: newAddress,
});
}
