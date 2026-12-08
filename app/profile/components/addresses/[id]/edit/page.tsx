import { db } from "../../../../../../lib/db/db";
import { Addresses } from "../../../../../../lib/db/schema";
import { getCurrentUser } from "../../../../../../lib/auth/getCurrentUser";
import { eq, and } from "drizzle-orm";
import EditAddressForm from "./EditAddressForm";

export default async function EditAddressPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const user = await getCurrentUser();

  if (!user) {
    return <p>Please log in to edit an address.</p>;
  }

  const result = await db
    .select()
    .from(Addresses)
    .where(and(eq(Addresses.id, Number(id)), eq(Addresses.userId, user.id)))
    .limit(1);

  const address = result[0];

  if (!address) {
    return <p>Address not found.</p>;
  }

  return (
    <section className="min-h-screen">
      

      <EditAddressForm address={address} />
    </section>
  );
}
