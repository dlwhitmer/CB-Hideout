
"use client";

import { useEffect, useState } from "react";
import AddToCartButton from "../../../components/AddToCartButton";

interface User {
  firstName: string;
  lastName: string;
}

interface WishlistItem {
  id: number;
  productId: string;
  game: string;
  name?: string;
  image?: string;
  price: number | null;
}

export default function WishListClient({
  userId,
}: {
  userId: string;
}) {
  const [user, setUser] = useState<User | null>(null);
  const [wishlistItems, setwishlistItems] = useState<WishlistItem[]>([]);
  const [loadingwishList, setLoadingwishList] = useState(true);

  useEffect(() => {
    async function loadData() {
      try {
        const userRes = await fetch("/api/auth/me");
        const userData = await userRes.json();
        setUser(userData.user);

        const wishListRes = await fetch("/api/wishlist");
        const wishListData = await wishListRes.json();

        if (wishListRes.ok) {
          setwishlistItems(wishListData.wishlistItems ?? []);
        }
      } catch (error) {
        console.error("Error loading WishList:", error);
      } finally {
        setLoadingwishList(false);
      }
    }

    loadData();
  }, []);

  async function removeItem(id: number) {
    const res = await fetch(`/api/wishlist/${id}`, {
      method: "DELETE",
    });

    if (!res.ok) {
      alert("Could not remove item.");
      return;
    }

    setwishlistItems((items) =>
      items.filter((item) => item.id !== id)
    );
  }

  return (
    <div className="border ">
      <h1 className="text-xl font-bold text-center text-[#fff]">
        Welcome To:
      </h1>

      {/* <div className="text-2xl font-bold text-center text-black border-b-2">
        {user ? `${user.firstName} ${user.lastName}` : "Loading..."}
      </div> */}

      <h2 className="text-2xl font-bold text-center text-[#fff] mt-1">
  {user ? `${user.firstName}'s Wishlist` : "Loading..."}
</h2>

      {loadingwishList ? (
        <p>Loading wishList...</p>
      ) : wishlistItems.length === 0 ? (
        <p className="text-[#fff]">Your WishList is empty.</p>
      ) : (
        <div className="grid grid-cols-1  md:grid-cols-5">
          {wishlistItems.map((wishList) => (
            <div
              key={wishList.id}
              className="border-b border-r p-4 text-black"
            >
              <div className="grid grid-col bg-[#bg-[#15165e]]">
                <div className="m-[6_2_2_2]">
                  <img
                    src={wishList.image}
                    alt={wishList.name || "Card image"}
                    className="w-50 h-50 object-contain"
                  />
                </div>

                <div className="ml-5 mb-6 mt-auto h-fit mx-auto">
                  <p className="text-center text-[#fff]">
                    Price:{" "}
                    {wishList.price !== null
                      ? `$${wishList.price.toFixed(2)}`
                      : "Price unavailable"}
                  </p>
                  <button
                      type="button"
                      onClick={() => removeItem(wishList.id)}
                      className="rounded-lg mb-2 mt-1 h-7 bg-red-700 grid items-self-center justify-self-center text-[14px] text-white  font-semibold px-3 py-1"
                    >
                      Remove
                    </button>
                  <div className="bg-amber-300 grid items-center justify-center border-2 rounded-xl">
                     <AddToCartButton productId={wishList.productId}/>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
