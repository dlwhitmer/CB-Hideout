"use client";
import { useState, type FormEvent } from "react";

export default function AddAddressForm() {
  const [addressLabel, setAddressLabel] = useState("");

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const body = Object.fromEntries(formData.entries());
    console.log(JSON.stringify(body, null, 2));

    const res = await fetch("/api/profile/addresses", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(body),
    });

    const data = await res.json();

    if (!res.ok) {
      alert(data.error || "Failed to save address");
      return;
    }

    alert("Address saved successfully!");
  }

  return (
    <form onSubmit={onSubmit} className="flex flex-col gap-2">
      <div className="flex gap-4">
        <div className="flex 1  flex-col">
          <label className="text-[#fff] text-xs">First Name</label>
          <input
            type="text"
            name="firstName"
            required
            placeholder="First Name"
            className="border w-50 bg-[#fbf2c4] placeholder: text-black text-sm font-semibold"
          />
        </div>
        <div className="flex 1  flex-col ">
          <label className="text-xs text-[#fff]">Last Name</label>
          <input
            type="text"
            name="lastName"
            required
            placeholder="Last Name"
            className="border w-50 bg-[#fbf2c4] placeholder: text-black text-sm font-semibold"
          />
        </div>
      </div>
      <div className="flex gap-4">
        <div className="flex 1 flex-col">
          <label className="text-xs text-[#fff]">Address</label>
          <input
            type="text"
            name="address"
            required
            placeholder="Address"
            className="border w-50 bg-[#fbf2c4] placeholder: text-black text-sm font-semibold"
          />
        </div>
        <div className="flex 1 flex-col">
          <label className=" text-[#000]  text-xs">Suite or Apartment</label>
          <input
            type="text"
            name="apartmentSuite"
            placeholder="Apt/Suite (optional)"
            className=" border w-50 bg-[#fbf2c4] placeholder: text-black text-sm font-semibold "
          />
        </div>
      </div>
      <div className="flex gap-4">
        <div className="flex 1 flex-col">
          <label className="text-xs text-[#fff]">PO Box</label>
          <input
            type="text"
            name="po_box"
            placeholder="PO Box (optional)"
            className="border w-50 bg-[#fbf2c4] placeholder: text-black text-sm font-semibold"
          />
        </div>
        <div className="flex 1 flex-col">
          <label className="text-xs text-[#fff]">City</label>
          <input
            type="text"
            name="city"
            required
            placeholder="City"
            className="border w-50 bg-[#fbf2c4] placeholder: text-black text-sm font-semibold"
          />
        </div>
      </div>
      <div className="flex gap-4">
        <div className="flex 1 flex-col">
          <label className="text-xs text-[#fff]">State</label>
          <input
            type="text"
            name="state"
            required
            placeholder="State"
            className="border w-50 bg-[#fbf2c4] placeholder: text-black text-sm font-semibold"
          />
        </div>
        <div className="flex 1 flex-col">
          <label className="text-xs text-[#fff]">Zipcode</label>
          <input
            type="text"
            name="zipCode"
            required
            placeholder="Zipcode"
            className="border w-50 bg-[#fbf2c4] placeholder: text-black text-sm font-semibold"
          />
        </div>
      </div>
      <div className="flex gap-4">
        <div className="flex 1 flex-col">
          <label className="text-xs text-[#fff]">E-mail</label>
          <input
            type="email"
            name="e-mail"
            required
            placeholder="E-mail"
            className="border w-50 bg-[#fbf2c4] placeholder: text-black text-sm font-semibold"
          />
        </div>
        <div className="flex 1 flex-col">
          <label className="text-xs text-[#fff]">Country</label>
          <input
            type="text"
            name="country"
            required
            placeholder="Country"
            className="border w-50 bg-[#fbf2c4] placeholder: text-black text-sm font-semibold"
          />
        </div>
      </div>
      <div className="flex gap-8">
        {/* Address Type */}
        <div className="flex flex-1 text-[#fff] border text-center underline flex-col gap-2">
          <label>Address Type</label>

          <div className="flex gap-6">
            <label>
              <input type="radio" name="addressType" value="Shipping" />
              Shipping
            </label>

            <label>
              <input type="radio" name="addressType" value="Shipping" />
              Billing
            </label>
          </div>
        </div>

        {/* Address Label */}
        <div className="flex flex-1 flex-col border text-center gap-2 underline text-[#fff]">
          <label>Address Label</label>

          <select
            name="addressLabel"
            value={addressLabel}
            onChange={(e) => setAddressLabel(e.target.value)}
            className="border rounded-md p-2"
          >
            <option value="" className="text-[#000] font-semibold">
              Select a label
            </option>
            <option value="Home" className="text-[#000] font-semibold">
              Home
            </option>
            <option value="Work" className="text-[#000] font-semibold">
              Work
            </option>
            <option value="Parents" className="text-[#000] font-semibold">
              Parents
            </option>
            <option value="Relative" className="text-[#000] font-semibold">
              Relative
            </option>
            <option value="Friend" className="text-[#000] font-semibold">
              Friend
            </option>
            <option value="Vacation Home" className="text-[#000] font-semibold">
              Vacation Home
            </option>
            <option value="PO Box" className="text-[#000] font-semibold">
              PO Box
            </option>
            <option value="Other" className="text-[#000] font-semibold">
              Other
            </option>
          </select>
          {addressLabel === "Other" && (
            <input
              type="text"
              name="customAddressLabel"
              placeholder="Enter your address label"
              className="border rounded-md p-2"
              required
            />
          )}
        </div>
      </div>
      
      <div className="text-center mt-4 border w-35 mx-auto rounded-xl bg-amber-300">
        <button type="submit">Save Address</button>
      </div>
    </form>
  );
}
