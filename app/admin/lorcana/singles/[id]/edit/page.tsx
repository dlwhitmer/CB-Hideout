"use client";

import BackButton from "../../../../../backButton";
import { useParams } from "next/navigation";
import { useEffect, useState } from "react";

type LorcanaSingle = {
  id: number;
  Unique_ID: string;
  Name: string;
  CardNum: string;
  SetName: string | null;
  Rarity: string | null;
  Image: string | null;
  ourPrice: number | null;
};

export default function EditLorcanaSinglePage() {
  const { id } = useParams<{ id: string }>();

  const [card, setCard] = useState<LorcanaSingle | null>(null);
  const [ourPrice, setOurPrice] = useState("");
  const [condition, setCondition] = useState("");

  useEffect(() => {
    if (!id) return;

    async function load() {
      try {
        const res = await fetch(`/api/lorcana/singles/${id}`);

        if (!res.ok) {
          throw new Error("Could not load card");
        }

        const json = await res.json();
        const data = json.data as LorcanaSingle;

        setCard(data);
        setOurPrice(data.ourPrice == null ? "" : String(data.ourPrice));
      } catch (error) {
        console.error("Error loading card:", error);
      }
    }

    load();
  }, [id]);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();

    const res = await fetch(`/api/lorcana/singles/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        ourPrice: ourPrice === "" ? null : Number(ourPrice),
        condition: condition === "" ? null : String(condition),
      }),
    });

    if (!res.ok) {
      const error = await res.json();
      alert(error.error ?? "Could not save price.");
      return;
    }

    window.location.href = "/admin/lorcana/singles/inventory";
  }

  if (!card) return <div>Loading card...</div>;

  return (
    <div className=" min-h-screen w-full bg-[#ffd380]">
      <div className="mx-auto border-4 border-green-600 max-w-150 pt-3 text-center text-black">
        <h1 className="mb-4 text-[30px] font-bold">Edit Lorcana Card Price</h1>

        <form
          onSubmit={handleSubmit}
          className="flex max-w-150 flex-col gap-3 bg-[#fbf2c4] p-5"
        >
          <div className="flex justify-center">
            <BackButton />
          </div>

          <div className="flex justify-center">
            {card.Image && (
              <img
                src={card.Image}
                alt={card.Name}
                width={180}
                height={250}
                className="rounded shadow"
              />
            )}
          </div>
          <div className="border-b-3">
            <p className="underline">Card Name</p>
            <p className="text-base font-bold">{card.Name}</p>
            <p className="underline">Set Name</p>
            <p className="font-semibold">{card.SetName}</p>
            <p className="underline">Card ID:</p>
            <p className="break-all text-base font-semibold text-gray-600">
              {card.Unique_ID}
            </p>
          </div>
          <div className="grid grid-cols-3 gap-4 items-end">
            {/* Market Price */}
            <div>
              <label className="block text-sm mb-2">Current Price</label>
              <div className="border rounded px-3 py-2 bg-gray-100">
                ${Number(ourPrice || 0).toFixed(2)}
              </div>
            </div>

            {/* Our Price */}
            <div >
              <label className=" block text-sm mb-2">Our Price</label>
              <input
                type="number"
                step="0.01"
                value={ourPrice}
                onChange={(e) => setOurPrice(e.target.value)}
                className="w-full border rounded px-3 py-2"
              />
            </div>

            {/* Condition */}
            <div>
              <label className="block text-sm mb-2">Condition</label>
              <select
                value={condition}
                onChange={(e) => setCondition(e.target.value)}
                className="w-full h-10 border rounded px-3 py-2"
              >
                <option value="NM">Near Mint</option>
                <option value="LP">Lightly Played</option>
                <option value="MP">Moderately Played</option>
                <option value="HP">Heavily Played</option>
                <option value="DMG">Damaged</option>
              </select>
            </div>
          </div>



          <button
            type="submit"
            className="mx-auto w-30 rounded bg-blue-600 p-2 text-xl text-white"
          >
            Save
          </button>
        </form>
      </div>
    </div>
  );
}
