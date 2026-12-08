import { db } from "../../../../../lib/db/db";
import { Addresses } from "../../../../../lib/db/schema";
import { getCurrentUser } from "../../../../../lib/auth/getCurrentUser";
import { eq, and } from "drizzle-orm";


export async function PUT(
  req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const addressId = Number(id);

  if (!Number.isInteger(addressId) || addressId <= 0) {
    return Response.json({ error: "Invalid address ID" }, { status: 400 });
  }

  const body = await req.json();
  const user = await getCurrentUser();

  if (!user) {
    return Response.json({ error: "Not logged in" }, { status: 401 });
  }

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

  const result = await db
    .update(Addresses)
    .set({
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
    })
    .where(
      and(
        eq(Addresses.id, addressId),
        eq(Addresses.userId, user.id)
      )
    )
    .returning();

  if (result.length === 0) {
    return Response.json(
      { error: "Address not found" },
      { status: 404 }
    );
  }

  return Response.json({
    success: true,
    address: result[0],
  });
}