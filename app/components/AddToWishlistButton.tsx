"use client";

export default function AddToWishlistButton({
  productId,
}: {
  productId: string;
}) {
  async function handleAddToWishlist() {
    const res = await fetch("/api/wishlist", {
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
      alert(data.error || "Failed to add item to Wishlist");
      return;
    }

    alert("Added to Wishlist!");
  }

  return (
    <button
      type="button"
      onClick={handleAddToWishlist}
      className="rounded-full game-button px-3 py-2 text-sm font-semibold"
    >
      Add to Wishlist
    </button>
  );
}