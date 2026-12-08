"use client";

import BackButton from "../../../../../backButton";
import { Addresses } from "../../../../../../lib/db/schema";
import { useState, type FormEvent } from "react";

type EditAddressFormProps = {
  address: typeof Addresses.$inferSelect;
};

export default function EditAddressForm({ address }: EditAddressFormProps) {
  const [location, setLocation] = useState(address);
  const [addressLabel, setAddressLabel] = useState(address.addressLabel ?? "");
  const [customAddressLabel, setCustomAddressLabel] = useState("");
  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const body = Object.fromEntries(formData.entries());
    console.log(JSON.stringify(body, null, 2));

    const res = await fetch(`/api/profile/addresses/${address.id}`, {
      method: "PUT",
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
    <section>
      <div className="text-center">
        <BackButton />
      </div>
      <div className="text-center text-[#fff] text-2xl mb-2">
        <h1>Edit Address</h1>
      </div>
      <form onSubmit={onSubmit} className="grid grid-cols-[140px_160px_140px_160px]">
        <div>
          <div className="text-white border p-1 h-8 ">First Name</div>
          <div className="text-white border p-1 h-8">Last Name</div>
          <div className="text-white border p-1 h-8">Address</div>
          <div className="text-white border p-1 h-8">Apt/Suite</div>
          <div className="text-white border p-1 h-8">PO Box</div>
          <div className="text-white border p-1 h-8">City</div>
        </div>
        <div>
          <div className="w-full bg-[#fbf2c4] border-b p-1 h-8">
            <input
              type="text"
              name="firstName"
              value={location.firstName}
              required
              onChange={(e) =>
                setLocation({ ...location, firstName: e.target.value })
              }
              className="text-black font-semibold"
            ></input>
          </div>
          <div className="w-full bg-[#fbf2c4] border-b p-1 h-8">
            <input
              type="text"
              name="lastName"
              value={location.lastName}
              required
              onChange={(e) =>
                setLocation({ ...location, lastName: e.target.value })
              }
              className="text-black font-semibold"
            ></input>
          </div>
          <div className="w-full bg-[#fbf2c4] border-b p-1 h-8">
            <input
              type="text"
              name="address"
              value={location.address}
              required
              onChange={(e) =>
                setLocation({ ...location, address: e.target.value })
              }
              className="text-black font-semibold"
            ></input>
          </div>
          <div className="w-full bg-[#fbf2c4] border-b p-1 h-8">
            <input
              type="text"
              name="apartmentSuite"
              value={location.apartmentSuite || "N/A"}
              required
              onChange={(e) =>
                setLocation({ ...location, apartmentSuite: e.target.value })
              }
              className="text-black font-semibold"
            ></input>
          </div>
          <div className="w-full bg-[#fbf2c4] border-b p-1 h-8">
            <input
              type="text"
              name="poBox"
              value={location.poBox}
              required
              onChange={(e) =>
                setLocation({ ...location, poBox: e.target.value })
              }
              className="text-black font-semibold"
            ></input>
          </div>
          <div className="w-full bg-[#fbf2c4] border-b p-1 h-8">
            <input
              type="text"
              name="city"
              value={location.city}
              required
              onChange={(e) =>
                setLocation({ ...location, city: e.target.value })
              }
              className="text-black font-semibold"
            ></input>
          </div>
        </div>
        <div>
          <div className="text-white border p-1 h-8">State</div>
          <div className="text-white border p-1 h-8">Zipcode</div>
          <div className="text-white border p-1 h-8">Country</div>
          <div className="text-white border p-1 h-8">Phone</div>
          <div className="text-white border p-1 h-8">Address Label</div>
          <div className="text-white border p-1 h-8">Address Type</div>
          </div>
          <div>
            <div>
              <div className="w-full bg-[#fbf2c4] border-b p-1 h-8">
                <input
                  type="text"
                  name="state"
                  value={location.state}
                  required
                  onChange={(e) =>
                    setLocation({ ...location, state: e.target.value })
                  }
                  className="text-black font-semibold"
                ></input>
              </div>
              <div className="w-full bg-[#fbf2c4] border-b p-1 h-8">
                <input
                  type="text"
                  name="zipCode"
                  value={location.zipCode}
                  required
                  onChange={(e) =>
                    setLocation({ ...location, zipCode: e.target.value })
                  }
                  className="text-black font-semibold"
                ></input>
              </div>
              <div className="w-full bg-[#fbf2c4] border-b p-1 h-8">
                <input
                  type="text"
                  name="country"
                  value={location.country}
                  required
                  onChange={(e) =>
                    setLocation({ ...location, country: e.target.value })
                  }
                  className="text-black font-semibold"
                ></input>
              </div>
              <div className="w-full bg-[#fbf2c4] border-b p-1 h-8">
                <input
                  type="text"
                  name="phoneNumber"
                  value={location.phoneNumber || "N/A"}
                  required
                  onChange={(e) =>
                    setLocation({ ...location, phoneNumber: e.target.value })
                  }
                  className="text-black font-semibold"
                ></input>
              </div>
              <div className="w-full bg-[#fbf2c4] border-b p-1 h-8">
                <input
                  type="text"
                  name="addressLabel"
                  value={location.addressLabel}
                  required
                  onChange={(e) =>
                    setLocation({ ...location, addressLabel: e.target.value })
                  }
                  className="text-black font-semibold"
                ></input>
              </div>
              <div className="w-full bg-[#fbf2c4] border-b p-1 h-8">
                <input
                  type="text"
                  name="addressType"
                  value={location.addressType}
                  required
                  onChange={(e) =>
                    setLocation({ ...location, addressType: e.target.value })
                  }
                  className="text-black font-semibold"
                ></input>
              </div>
            </div>
          </div>
         
            {/* Address Type */}
          <div className="flex flex-1 flex-col col-span-2 bg-[#fbf2c4]  items-center gap-2 mt-3">
            <label>Address Type</label>

            <div className="flex gap-6">
              <label>
                <input type="radio" name="addressType" value="Shipping" />
                Shipping
              </label>

              <label>
                <input type="radio" name="addressType" value="Billing" />
                Billing
              </label>
            </div>
          </div>
          {/* Address Label */}
          <div className="flex flex-1 flex-col col-span-2 border-l-2 bg-[#fbf2c4] text-[#000] items-center gap-2 mt-3">
            <label className="text-[#000]  ">Address Label</label>

            <select
              name="addressLabel"
              value={addressLabel}
              onChange={(e) => setAddressLabel(e.target.value)}
              className="border border-[#000] bg-[#fbf2c4]  rounded-md text-[#000] p-2"
            >
              <option value="">Select a label</option>
              <option value="Home">Home</option>
              <option value="Work">Work</option>
              <option value="Parents">Parents</option>
              <option value="Relative">Relative</option>
              <option value="Friend">Friend</option>
              <option value="Vacation Home">Vacation Home</option>
              <option value="PO Box">PO Box</option>
              <option value="Other">Other</option>
            </select>
            {addressLabel === "Other" && (
              <input
                type="text"
                name="customAddressLabel"
                placeholder="Enter your address label"
                className="border rounded-md p-2"
                value={customAddressLabel}
                onChange={(e) => setCustomAddressLabel(e.target.value)}
                required
              />
            )}
          </div>
      
        <div className="col-span-4 flex justify-center mt-6">
          <button
            type="submit"
            className="bg-blue-500 text-white px-4 py-2 rounded-md"
          >
            Submit
          </button>
        </div>

      </form>

    </section>
  );
}
