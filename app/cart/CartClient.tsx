"use client";

import { useEffect, useState } from "react";

interface User {
  firstName: string;
  lastName: string;
}

interface CartItem {
  id: number;
  productId: string;
  game: string;
  condition: string;
  finish: string;
  quantity: number;
  name?: string;
  image?: string;
  price: number | null;
}

export default function CartClient({ userId }: { userId: string }) {
  const [user, setUser] = useState<User | null>(null);
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [loadingCart, setLoadingCart] = useState(true);

  useEffect(() => {
    async function loadData() {
      try {
        // Get logged-in user
        const userRes = await fetch("/api/auth/me");
        const userData = await userRes.json();

        setUser(userData.user);

        // Get user's cart
        const cartRes = await fetch("/api/cart");
        const cartData = await cartRes.json();

        if (cartRes.ok) {
          setCartItems(cartData.cartItems);
        }
      } catch (error) {
        console.error("Error loading cart:", error);
      } finally {
        setLoadingCart(false);
      }
    }

    loadData();
  }, []);

  async function updateQuantity(id: number, quantity: number) {
    if (quantity < 1) return;

    const res = await fetch(`/api/cart/${id}`, {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ quantity }),
    });

    if (!res.ok) {
      alert("Could not update quantity.");
      return;
    }

    setCartItems((items) =>
      items.map((item) => (item.id === id ? { ...item, quantity } : item)),
    );
  }

  async function removeItem(id: number) {
    const res = await fetch(`/api/cart/${id}`, {
      method: "DELETE",
    });

    if (!res.ok) {
      alert("Could not remove item.");
      return;
    }

    setCartItems((items) => items.filter((item) => item.id !== id));
  }

  return (
    <div className="bg-[#082d50] ">
      <h1 className="text-3xl font-bold text-center text-[#fff]">Welcome:</h1>

      <h2 className="text-xl text-[#fff] font-bold text-center  mt-2">
  {user ? `${user.firstName}'s Cart` : "Loading..."}
</h2>

      {loadingCart ? (
        <p>Loading cart...</p>
      ) : cartItems.length === 0 ? (
        <p>Your cart is empty.</p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-2">
          {cartItems.map((cart) => (
            <div key={cart.id} className="border-b border-r p-4 text-black">
              <div className="grid grid-cols-3 text-sm text-[#b0e0e6] rounded-2xl border-2 bg-[#15165e]">
                <div>
                  <img
                    src={cart.image}
                    alt={cart.name || "Card image"}
                    className="object-contain"
                  />
                </div>

                <div className="ml-5 w-fit">
                  <p>
                    Game:{" "}
                    {cart.game.charAt(0).toUpperCase() + cart.game.slice(1)}
                  </p>
                  <p>Product ID: {cart.productId}</p>
                  <p>Finish: {cart.finish}</p>
                  <p>Condition: {cart.condition}</p>
                  <p>
                    Price:{" "}
                    {cart.price !== null
                      ? `$${cart.price.toFixed(2)}`
                      : "Price unavailable"}
                  </p>

                  <p>
                    Subtotal:{" "}
                    {cart.price !== null
                      ? `$${(cart.price * cart.quantity).toFixed(2)}`
                      : "Price unavailable"}
                  </p>

                  <div className="flex items-center gap-3 mt-2">
                    <button
                      type="button"
                      onClick={() => updateQuantity(cart.id, cart.quantity - 1)}
                      disabled={cart.quantity <= 1}
                      className="rounded border px-3 py-1"
                    >
                      -
                    </button>

                    <span className="font-bold">{cart.quantity}</span>

                    <button
                      type="button"
                      onClick={() => updateQuantity(cart.id, cart.quantity + 1)}
                      className="rounded border px-3 py-1"
                    >
                      +
                    </button>

                    <button
                      type="button"
                      onClick={() => removeItem(cart.id)}
                      className="rounded-lg bg-red-700 text-white px-3 py-1"
                    >
                      Remove
                    </button>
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
