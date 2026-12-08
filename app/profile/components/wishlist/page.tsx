import { getCurrentUser } from "../../../../lib/auth/getCurrentUser";
import WishListClient from "./WishListClient";

export default async function WishListPage() {
  const user = await getCurrentUser();

  if (!user) {
    return <p>Please log in to view your wishlist.</p>;
  }

  return <WishListClient userId={String(user.id)} />;
}