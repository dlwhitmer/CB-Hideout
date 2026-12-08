"use client";

export default function AddToCartButton({
  productId,
}: {
  productId: string;
}) {
  async function handleAddToCart() {
    const res = await fetch("/api/cart", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        productId,
        game: "magic",
        quantity: 1,
        condition: "NM",
        finish: "Normal",
      }),
    });

    const data = await res.json();

    if (!res.ok) {
      alert(data.error || "Failed to add item to cart");
      return;
    }

    alert("Added to cart!");
  }

  return (
    <div className="grid">
      <button
      type="button"
      onClick={handleAddToCart}
      className=" grid items-center justify-center rounded-full text-sm  game-button px-3 py-2 font-semibold"
    >
      Add to Cart
    </button>
    </div>
  );
}