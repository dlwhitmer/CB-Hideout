


"use client";

import { useState } from "react";

type InventoryItem = {
  id: number;
  sku: string;
  marketPrice: number;
  ourPrice: string;
  condition: string;
};

export default function InventoryPricingTable() {
  const [items, setItems] = useState<InventoryItem[]>([
    {
      id: 1,
      sku: "GUN-000001",
      marketPrice: 12.50,
      ourPrice: "12.99",
      condition: "NM",
    },
    {
      id: 2,
      sku: "GUN-000002",
      marketPrice: 12.50,
      ourPrice: "10.99",
      condition: "LP",
    },
    {
      id: 3,
      sku: "GUN-000003",
      marketPrice: 12.50,
      ourPrice: "8.50",
      condition: "MP",
    },
  ]);

  const updateItem = (
    id: number,
    field: "ourPrice" | "condition",
    value: string
  ) => {
    setItems((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, [field]: value } : item
      )
    );
  };

  const handleEdit = (id: number) => {
    console.log("Edit inventory item:", id);
    // Add your save/update API call here.
  };

  return (
    <div className="w-full overflow-x-auto">
      <table className="w-full border-collapse text-sm">
        <thead>
          <tr className="border-b border-gray-600 text-left">
            <th className="p-3">SKU</th>
            <th className="p-3">Market Price</th>
            <th className="p-3">Our Price</th>
            <th className="p-3">Condition</th>
            <th className="p-3">Action</th>
          </tr>
        </thead>

        <tbody>
          {items.map((item) => (
            <tr key={item.id} className="border-b border-gray-700">
              <td className="p-3">{item.sku}</td>

              <td className="p-3">
                ${item.marketPrice.toFixed(2)}
              </td>

              <td className="p-3">
                <input
                  type="number"
                  step="0.01"
                  min="0"
                  value={item.ourPrice}
                  onChange={(e) =>
                    updateItem(item.id, "ourPrice", e.target.value)
                  }
                  className="w-24 rounded border border-gray-600 bg-black p-2 text-white"
                />
              </td>

              <td className="p-3">
                <select
                  value={item.condition}
                  onChange={(e) =>
                    updateItem(item.id, "condition", e.target.value)
                  }
                  className="rounded border border-gray-600 bg-black p-2 text-white"
                >
                  <option value="NM">Near Mint</option>
                  <option value="LP">Lightly Played</option>
                  <option value="MP">Moderately Played</option>
                  <option value="HP">Heavily Played</option>
                  <option value="DMG">Damaged</option>
                </select>
              </td>

              <td className="p-3">
                <button
                  type="button"
                  onClick={() => handleEdit(item.id)}
                  className="rounded bg-blue-600 px-3 py-2 text-white hover:bg-blue-700"
                >
                  Save
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
