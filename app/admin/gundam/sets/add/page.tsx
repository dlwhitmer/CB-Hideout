"use client";

// import { integer } from "drizzle-orm/gel-core";
import { useState } from "react";

export default function AddGundamSetPage() {
  const [form, setForm] = useState({
    setName: "",
    setCode: "",
    cardCount: "",
  });

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();

    await fetch("/api/gundam/sets", {
      method: "POST",
      body: JSON.stringify(form),
    });

    window.location.href = "/admin/gundam/sets";
  }

  return (
    <div>
      <h1>Add Gundam Single</h1>

      <form onSubmit={handleSubmit}>
        <input
          placeholder="Name"
          value={form.setName}
          onChange={(e) => setForm({ ...form, setName: e.target.value })}
        />

        

        <button type="submit">Add Set</button>
      </form>
    </div>
  );
}
