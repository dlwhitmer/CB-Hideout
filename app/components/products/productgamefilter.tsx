"use client";

import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function ProductGameFilter() {
  const [inquire, setInquire] = useState("");

  const router = useRouter();
  function resetInputs() {
   
    setInquire("");
  }
  return (
    <section className="gundam-theme flex flex-col gap-1">
      
      <section className="pt-1">
        {/* PRICE FILTER */}
        <div className="relative group">
          <div className="game-filters flex justify-center">
            <span>Sort by Price</span>
            <span className="text-[10px] ml-2">▶</span>
          </div>

          {/* SUB MENU */}
          <div
            className="
          gundam-sub
           "   >
            <Link
              href="/procucts?minPrice=0.01&maxPrice=9.99"
              className="product-links game-panel"
            >
              $0.01 - $9.99
            </Link>
            <Link
              href="/products?minPrice=10&maxPrice=29.99"
              className="product-links game-panel"
            >
              $10 - $29.99
            </Link>
            <Link
              href="/products?minPrice=30&maxPrice=49.99"
              className="product-links game-panel"
            >
              $30 - $49.99
            </Link>
            <Link
              href="/products?minPrice=50&maxPrice=99.99"
              className="product-links game-panel"
            >
              $50 - $99.99
            </Link>
            <Link
              href="/products?minPrice=100&maxPrice=249.99"
              className="product-links game-panel"
            >
              $100 - $249.99
            </Link>
            <Link
              href="/products?minPrice=250"
              className="product-links game-panel"
            >
              $250+
            </Link>
          </div>
        </div>
      </section>
      <section className="pt-1">
        {/* PRICE FILTER */}
        <div className="relative group">
          <div className="game-filters flex justify-center">
            <span>Sort by Price</span>
            <span className="text-[10px] ml-2">▶</span>
          </div>

          {/* SUB MENU */}
          <div
            className="
          gundam-sub
           "   >
            <Link
              href="/procucts?minPrice=0.01&maxPrice=9.99"
              className="product-links game-panel"
            >
              $0.01 - $9.99
            </Link>
            <Link
              href="/products?minPrice=10&maxPrice=29.99"
              className="product-links game-panel"
            >
              $10 - $29.99
            </Link>
            <Link
              href="/products?minPrice=30&maxPrice=49.99"
              className="product-links game-panel"
            >
              $30 - $49.99
            </Link>
            <Link
              href="/products?minPrice=50&maxPrice=99.99"
              className="product-links game-panel"
            >
              $50 - $99.99
            </Link>
            <Link
              href="/products?minPrice=100&maxPrice=249.99"
              className="product-links game-panel"
            >
              $100 - $249.99
            </Link>
            <Link
              href="/products?minPrice=250"
              className="product-links game-panel"
            >
              $250+
            </Link>
          </div>
        </div>
      </section>
     
    </section>
  );
}
