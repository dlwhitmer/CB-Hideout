import BackButton from "../../../backButton";
import { db } from "../../../../lib/db/db";
import { getCurrentUser } from "../../../../lib/auth/getCurrentUser";
import { Addresses } from "../../../../lib/db/schema";
import { eq } from "drizzle-orm";
import Link from "next/link";
import EditAddressForm from "./[id]/edit/EditAddressForm";

export default async function MyAddresses() {
  const user = await getCurrentUser();
  const address = await db
    .select()
    .from(Addresses)
    .where(eq(Addresses.userId, user.id))
    .limit(1);

  return (
    <section className="grid grid-cols-[150px_150px_150px_150px] gap-0 mx-auto w-fit">
      {/* HEADERS */}
      <div className="col-span-2 text-center text-[#ffdb58] font-bold p-2">
        Shipping Address
      </div>

      <div className="col-span-2 text-center text-[#ffdb58] font-bold p-2">
        Billing Address
      </div>

      {/* LABELS - SHIPPING */}
      <div className="text-sm text-black bg-[#fbf2c4] font-semibold text-left border-r">
        <p className="border p-1">First Name</p>
        <p className="border p-1">Last Name</p>
        <p className="border p-1">Address</p>
        <p className="border p-1">Apt/Suite (optional)</p>
        <p className="border p-1">PO Box (optional)</p>
        <p className="border p-1">City</p>
        <p className="border p-1">State</p>
        <p className="border p-1">Zip Code</p>
        <p className="border p-1">Country</p>
        <p className="border p-1">Phone (optional)</p>
        <p className="border-[0_0_1_1] p-1">Address Label</p>
      </div>

      {/* VALUES - SHIPPING */}
      <div className="text-sm text-black bg-[#fbf2c4] font-semibold text-left border-r">
        <p className="border p-1">{user.firstName || "\u00A0"}</p>
        <p className="border p-1">{user.lastName || "\u00A0"}</p>
        <p className="border p-1">{user.address || "\u00A0"}</p>
        <p className="border p-1">{address[0]?.apartmentSuite || "\u00A0"}</p>
        <p className="border p-1">{user.po_box || "\u00A0"}</p>
        <p className="border p-1">{user.city || "\u00A0"}</p>
        <p className="border p-1">{user.state || "\u00A0"}</p>
        <p className="border p-1">{user.zipcode || "\u00A0"}</p>
        <p className="border p-1">{address[0]?.country || "\u00A0"}</p>
        <p className="border p-1">{address[0]?.phoneNumber || "\u00A0"}</p>
        <p className="border-b p-1">{address[0]?.addressLabel || "\u00A0"}</p>
      </div>

      {/* LABELS - BILLING */}
      <div className="text-sm text-black bg-[#fbf2c4] font-semibold text-left border-r">
        <p className="border p-1">First Name</p>
        <p className="border p-1">Last Name</p>
        <p className="border p-1">Address</p>
        <p className="border p-1">Apt/Suite (optional)</p>
        <p className="border p-1">PO Box (optional)</p>
        <p className="border p-1">City</p>
        <p className="border p-1">State</p>
        <p className="border p-1">Zip Code</p>
        <p className="border p-1">Country</p>
        <p className="border p-1">Phone (optional)</p>
        <p className="border-b p-1">Address Label</p>
      </div>

      {/* VALUES - BILLING */}
      <div className="text-sm text-black bg-[#fbf2c4] font-semibold text-left">
        <p className="border p-1">{user.firstName || "\u00A0"}</p>
        <p className="border p-1">{user.lastName || "\u00A0"}</p>
        <p className="border p-1">{user.address || "\u00A0"}</p>
        <p className="border p-1">{address[0]?.apartmentSuite || "\u00A0"}</p>
        <p className="border p-1">{user.po_box || "\u00A0"}</p>
        <p className="border p-1">{user.city || "\u00A0"}</p>
        <p className="border p-1">{user.state || "\u00A0"}</p>
        <p className="border p-1">{user.zipcode || "\u00A0"}</p>
        <p className="border p-1">{address[0]?.country || "\u00A0"}</p>
        <p className="border p-1">{address[0]?.phoneNumber || "\u00A0"}</p>
        <p className="border-[0_1_1_1] p-1">
          {address[0]?.addressLabel || "\u00A0"}
        </p>
      </div>

      {/* BUTTONS */}
      <div className="col-span-2 text-center m-4 p-3">
        <Link
          href="/profile/components/addresses/add"
          className="text-[#ffdb58] font-semibold p-2 border-2 rounded-lg hover:bg-[#ffdb58] hover:text-black"
        >
          Add New Address
        </Link>
      </div>

      <div className="col-span-2 text-center m-4 p-3">
        <Link
          href={`/profile/components/addresses/${address[0]?.id}/edit`}
          className="text-[#ffdb58] pr-7 pl-7 font-semibold p-2 border-2 rounded-lg hover:bg-[#ffdb58] hover:text-black"
        >
          Edit Address
        </Link>
      </div>
    </section>
  );
}
