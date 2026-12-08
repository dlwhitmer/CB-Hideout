"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";

type HeaderClientProps = {
  userName: string | null;
  cartCount: number;
};

export default function HeaderClient({
  userName,
  cartCount,
}: HeaderClientProps) {
  const handleLogout = async () => {
    const response = await fetch("/api/auth/logout", {
      method: "POST",
    });

    if (response.ok) {
      window.location.href = "/login";
    }
  };

  const [mobileOpen, setMobileOpen] = useState(false);
  const [search, setSearch] = useState("");
  return (
    <header className=" theme-main relative w-full  border-[#114292] border-b-3 bg-[#082D50] shadow-md z-100">
      {/* Top Row: Logo + Search + Right Nav */}
      <div className="max-w-7xl mx-auto grid grid-cols-3 items-start px-6 bg-[#082D50]">
        {/* LEFT COLUMN: Page Links */}
        {/*LEFT COLUMN*/}
        <div className="grid grid-cols-3 justify-center gap-4">
          {/* Your page links */}
          <div className="flex flex-col gap-2">
            <h1 className="flex justify-center text-[#87ceeb] text-base underline">
              Shop
            </h1>
            <div className="">
              <Link
                href="/magic/singles"
                className="flex justify-center text-[#fbf2c4] pb-2 text-sm"
              >
                {" "}
                Single Cards
              </Link>
              <Link
                href="/magic/singles"
                className="flex justify-center text-[#fbf2c4] pb-2 text-sm"
              >
                Sealed Product
              </Link>
              <Link
                href="/magic/singles"
                className="flex justify-center text-[#fbf2c4] pb-2  text-sm"
              >
                Accessories
              </Link>
              <Link
                href="/magic/singles"
                className="flex justify-center text-[#fbf2c4] pb-2  text-sm"
              >
                Supplies
              </Link>
              <Link
                href="/magic/singles"
                className="flex justify-center text-[#fbf2c4] text-sm"
              >
                Collectables
              </Link>
            </div>
          </div>
          <div className="flex flex-col text-[#87ceeb] underline gap-1 ">
            <p>Account Info</p>
            <Link
              href="/profile/"
              className="flex justify-center text-[#fbf2c4] text-sm"
            >
              My Account
            </Link>
            {userName ? (
              <button
                onClick={handleLogout}
                className="flex justify-center text-[#fbf2c4] text-sm"
              >
                Log Out
              </button>
            ) : (
              <Link
                href="/login"
                className="flex justify-center text-[#fbf2c4] text-sm"
              >
                Log In
              </Link>
            )}
            <Link
              href="/magic/singles"
              className="flex justify-center text-[#fbf2c4] text-sm"
            >
              My Orders
            </Link>
            <Link
              href="/profile/components/wishlist"
              className="flex justify-center text-[#fbf2c4] text-sm"
            >
              Wish List
            </Link>
            {/* <Link
              href="/cart"
              className="flex justify-center text-[#fbf2c4] text-sm"
            >
              My Cart
            </Link> */}
          </div>
          <div className="flex flex-col gap-1 ">
            <h1 className="flex justify-center text-[#87ceeb] text-base underline">
              Contact Info
            </h1>
            <Link
              href="/about"
              className="flex justify-center text-[#fbf2c4] text-sm"
            >
              About Us
            </Link>
            <Link
              href="/store-hours"
              className="flex justify-center text-[#fbf2c4] text-sm"
            >
              Store Hours
            </Link>
            <Link
              href="/admin-login"
              className="flex justify-center text-[#fbf2c4] text-sm"
            >
              Admin Login
            </Link>
          </div>
        </div>

        {/* CENTER COLUMN: Logo */}
        <div className="flex justify-center">
          {/* Your logo */}
          <Link href="/" className="flex justify-center pt-3">
            <Image
              src="/Branding/Logo/Cardboard Hideout Gaming Logo2.webp"
              alt="Site Logo"
              width={1024}
              height={1024}
              className="h-40 w-auto rounded-3xl"
              priority
            />
          </Link>
        </div>

        {/* RIGHT COLUMN: Hamburger + Search */}
        <div className="flex flex-col items-end gap-2 h-full">
          {/* Hamburger Menu */}
          <div>
            <div>
              <button
                type="button"
                className="lg:hidden text-[#fbf2c4] text-3xl p-2"
                onClick={() => setMobileOpen(!mobileOpen)}
                aria-label="Toggle menu"
              >
                ☰
              </button>
            </div>
          </div>

          {/* Search Bar */}
          <div className="hidden lg:block w-full">
            <input
              type="text"
              placeholder="Search cards, sets, or artists…"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  window.location.href = `/search?q=${encodeURIComponent(search)}`;
                }
              }}
              className="w-full px-6 py-2 rounded-lg bg-white text-gray-900 shadow focus:outline-none"
            />
          </div>

          <div>{/* Search bar */}</div>

          <div className="mt-auto text-[#fbf2c4]">
            <Link href="/cart" className="flex flex-col items-center">
              <div className="relative">
                <img
                  src="/images/backgrounds/shopping-cart.webp"
                  width={50}
                  alt="Shopping Cart"
                />

                {cartCount > 0 && (
                  <span
                    className="absolute -top-2 -right-2
          bg-red-600 text-white text-xs font-bold
          rounded-full min-w-5 h-5 px-1
          flex items-center justify-center"
                  >
                    {cartCount}
                  </span>
                )}
              </div>

              <p className="text-sm">My Cart</p>
            </Link>
          </div>

          {/* Mobile Search Bar */}
          <div className="px-4 pb-3 lg:hidden">
            <input
              type="text"
              placeholder="Search cards…"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  window.location.href = `/search?q=${encodeURIComponent(search)}`;
                }
              }}
              className="w-full px-4 py-2 rounded-lg bg-white text-gray-900 shadow focus:outline-none"
            />
          </div>
        </div>
      </div>
      <div className="flex flex-col mx-auto pt-4 items-center gap-2 px-6"></div>

      {mobileOpen && (
        <div className="lg:hidden bg-black border-t border-white/10 px-6 py-4">
          <div className=" mobile-menu-text">
            <Link href="/" onClick={() => setMobileOpen(false)}>
              Home
            </Link>

            <Link href="/about" onClick={() => setMobileOpen(false)}>
              About
            </Link>

            {/* Magic */}
            <div>
              <Link href="/magic/singles" onClick={() => setMobileOpen(false)}>
                Magic
              </Link>
            </div>

            {/* Gundam */}
            <div>
              <Link href="/gundam/singles" onClick={() => setMobileOpen(false)}>
                Gundam
              </Link>
            </div>

            {/* Lorcana */}
            <div>
              <Link
                href="/lorcana/singles"
                onClick={() => setMobileOpen(false)}
              >
                Lorcana
              </Link>
            </div>
            {/* One Piece */}
            <div>
              <Link
                href="/onepiece/singles"
                onClick={() => setMobileOpen(false)}
              >
                OnePiece
              </Link>
            </div>
            {/* RiftBound */}
            <div>
              <Link
                href="/riftbound/singles"
                onClick={() => setMobileOpen(false)}
              >
                RiftBound
              </Link>
            </div>

            <Link href="/login" onClick={() => setMobileOpen(false)}>
              Login
            </Link>

            <Link href="/admin-login" onClick={() => setMobileOpen(false)}>
              Admin
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
