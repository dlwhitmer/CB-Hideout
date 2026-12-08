import { getCurrentUser } from "../../../../../lib/auth/getCurrentUser";
import AddAddressForm from "./addaddressform";

export default async function AddNewAddress() {
  const user = await getCurrentUser();

  if (!user) {
    return <p>Please log in to add an address.</p>;
  }

  return (
    <section className="min-h-screen">
      <div className="text-2xl text-center text-white mb-4">
        <h1>⬇️Add New Address⬇️</h1>
      </div>

      <AddAddressForm />
    </section>
  );
}