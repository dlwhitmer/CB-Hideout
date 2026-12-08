"use client";

import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function LorcanaSinglesFilter() {
  const [inquire, setInquire] = useState("");
  const [attack, setAttack] = useState("");
  const [health, setHealth] = useState("");
  const [cost, setCost] = useState("");
  const [lvl, setLvl] = useState("");
  const router = useRouter();
  function resetInputs() {
    setHealth("");
    setAttack("");
    setLvl("");
    setCost("");
    setInquire("");
  }
  return (
    <section className="lorcana-theme flex flex-col gap-1">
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
          lorc-sub
      "
          >
            <Link
              href="/lorcana/singles?minPrice=0.01&maxPrice=9.99"
              className="product-links game-panel"
            >
              $0.01 - $9.99
            </Link>
            <Link
              href="/lorcana/singles?minPrice=10&maxPrice=29.99"
              className="product-links game-panel"
            >
              $10 - $29.99
            </Link>
            <Link
              href="/lorcana/singles?minPrice=30&maxPrice=49.99"
              className="product-links game-panel"
            >
              $30 - $49.99
            </Link>
            <Link
              href="/lorcana/singles?minPrice=50&maxPrice=99.99"
              className="product-links game-panel"
            >
              $50 - $99.99
            </Link>
            <Link
              href="/lorcana/singles?minPrice=100&maxPrice=249.99"
              className="product-links game-panel"
            >
              $100 - $249.99
            </Link>
            <Link
              href="/lorcana/singles?minPrice=250"
              className="product-links game-panel"
            >
              $250+
            </Link>
          </div>
        </div>
      </section>

      <section>
        <div className="relative group">
          <div className="game-filters flex justify-center">
            <span>Card Type</span>
            <span className="text-[10px] ml-2">▶</span>
          </div>

          {/* SUB MENU */}
          <div className="lorc-sub">
            <Link
              href="/lorcana/singles?cardType=UNIT"
              className="product-links game-panel"
            >
              UNIT
            </Link>
            <Link
              href="/lorcana/singles?cardType=PILOT"
              className="product-links game-panel"
            >
              PILOT
            </Link>
            <Link
              href="/lorcana/singles?cardType=COMMAND"
              className="product-links game-panel"
            >
              COMMAND
            </Link>
            <Link
              href="/lorcana/singles?cardType=BASE"
              className="product-links game-panel"
            >
              BASE
            </Link>
            <Link
              href="/lorcana/singles?cardType=RESOURCE"
              className="product-links game-panel"
            >
              RESOURCE
            </Link>
            <Link
              href="/lorcana/singles?cardType=EX BASE"
              className="product-links game-panel"
            >
              EX BASE
            </Link>
            <Link
              href="/lorcana/singles?cardType=EX RESOURCE"
              className="product-links game-panel"
            >
              EX RESOURCE
            </Link>
            <Link
              href="/lorcana/singles?cardType=EX TOKEN"
              className="product-links game-panel"
            >
              TOKEN
            </Link>
          </div>
        </div>
      </section>
      <section>
        {/* PRICE FILTER */}
        <div className="relative group">
          <div className="game-filters flex justify-center">
            <span>Card Color</span>
            <span className="text-[10px] ml-2">▶</span>
          </div>

          {/* SUB MENU */}
          <div
            className="
          lorc-sub
      "
          >
            <Link
              href="/lorcana/singles?color=Blue"
              className="product-links game-panel"
            >
              Blue
            </Link>
            <Link
              href="/lorcana/singles?color=Green"
              className="product-links game-panel"
            >
              Green
            </Link>
            <Link
              href="/lorcana/singles?color=Red"
              className="product-links game-panel"
            >
              Red
            </Link>
            <Link
              href="/lorcana/singles?color=White"
              className="product-links game-panel"
            >
              White
            </Link>
            <Link
              href="/lorcana/singles?color=Purple"
              className="product-links game-panel"
            >
              Purple
            </Link>
          </div>
        </div>
      </section>

      <section>
        <div className="relative group">
          <div className="game-filters flex justify-center">
            <span>Rarity</span>
            <span className="text-[10px] ml-2">▶</span>
          </div>

          {/* FIRST MENU */}
          <div className="lorc-sub">
            {/* COMMON */}
            <div className="relative group/common">
              <div className="product-links game-panel flex justify-between">
                <span>Common</span>
                <span className="text-xs ml-2">▶</span>
              </div>

              {/* SECOND MENU */}
              <div className="lorc-sub-level game-sub-menu">
                <Link href="/lorcana/singles?rarity=C">Common</Link>
                <Link href="/lorcana/singles?rarity=C%2B">Common +</Link>
                <Link href="/lorcana/singles?rarity=C%2B%2B">Common ++</Link>
              </div>
            </div>

            <div className="relative group/common">
              <div className="product-links game-panel flex justify-between">
                <span>Uncommon</span>
                <span className="text-xs ml-2">▶</span>
              </div>

              {/* SECOND MENU */}
              <div className="lorc-sub-level game-sub-menu">
                <Link href="/lorcana/singles?rarity=U">Uncommon</Link>
                <Link href="/lorcana/singles?rarity=U%2B">Uncommon +</Link>
                <Link href="/lorcana/singles?rarity=U%2B%2B">Uncommon ++</Link>
              </div>
            </div>
            <div className="relative group/common">
              <div className="product-links game-panel flex justify-between">
                <span>Rare</span>
                <span className="text-xs ml-2">▶</span>
              </div>

              {/* SECOND MENU */}
              <div className="lorc-sub-level game-sub-menu">
                <Link href="/lorcana/singles?rarity=R">Rare</Link>
                <Link href="/lorcana/singles?rarity=R%2B">Rare +</Link>
                <Link href="/lorcana/singles?rarity=R%2B%2B">Rare ++</Link>
              </div>
            </div>
            <div className="relative group/common">
              <div className="product-links game-panel flex justify-between">
                <span>Legend Rare</span>
                <span className="text-xs ml-2">▶</span>
              </div>

              {/* SECOND MENU */}
              <div className="lorc-sub-level game-sub-menu">
                <Link href="/lorcana/singles?rarity=LR">Legend Rare</Link>
                <Link href="/lorcana/singles?rarity=LR %2B">Legend Rare +</Link>
                <Link href="/lorcana/singles?rarity=LR %2B%2B">
                  Legend Rare ++
                </Link>
              </div>
            </div>
            <div className="relative group/common">
              <div className="product-links game-panel flex justify-between">
                <span>Promo</span>
                <span className="text-xs ml-2">▶</span>
              </div>

              {/* SECOND MENU */}
              <div className="lorc-sub-level game-sub-menu">
                <Link href="/lorcana/singles?rarity=P">Promo</Link>
                <Link href="/lorcana/singles?rarity=P%2B">Promo +</Link>
                <Link href="/lorcana/singles?rarity=P%2B%2B">Promo ++</Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className=" text-white flex justify-center">
        <input
          value={lvl}
          onChange={(e) => setLvl(e.target.value)}
          placeholder="Enter Level 1-10"
          className=" w-40 border border-white placeholder:text-yellow-300 text-center"
        />
        <button
          type="button"
          onClick={() => {
            router.push(`/lorcana/singles?level=${encodeURIComponent(lvl)}`);
            resetInputs();
          }}
          className="game-submit hover:scale-120"
        >
          &nbsp; Submit
        </button>
      </section>

      <section className=" text-white flex justify-center">
        <input
          value={cost}
          onChange={(e) => setCost(e.target.value)}
          placeholder="Enter Cost 1-10"
          className=" w-40 border border-white placeholder:text-yellow-300 text-center"
        />
        <button
          type="button"
          onClick={() => {
            router.push(`/lorcana/singles?cost=${encodeURIComponent(cost)}`);
            resetInputs();
          }}
          className="game-submit hover:scale-120"
        >
          &nbsp; Submit
        </button>
      </section>
      <section className=" text-white flex justify-center">
        <input
          value={attack}
          onChange={(e) => setAttack(e.target.value)}
          placeholder="Enter AP 1-10"
          className=" w-40 border border-white placeholder:text-yellow-300 text-center"
        />
        <button
          type="button"
          onClick={() => {
            router.push(`/lorcana/singles?ap=${encodeURIComponent(attack)}`);
            resetInputs();
          }}
          className="game-submit hover:scale-120"
        >
          &nbsp; Submit
        </button>
      </section>
      <section className=" text-white flex justify-center">
        <input
          value={health}
          onChange={(e) => setHealth(e.target.value)}
          placeholder="Enter HP 1-10"
          className=" w-40 border border-white placeholder:text-yellow-300 text-center"
        />
        <button
          type="button"
          onClick={() => {
            router.push(`/lorcana/singles?hp=${encodeURIComponent(health)}`);
            resetInputs();
          }}
          className="game-submit hover:scale-120"
        >
          &nbsp; Submit
        </button>
      </section>
      <section className=" text-white flex justify-center">
        <input
          value={inquire}
          onChange={(e) => setInquire(e.target.value)}
          placeholder="Enter Trait to filter"
          className=" w-40 border border-white placeholder:text-yellow-300 text-center"
        />
        <button
          type="button"
          onClick={() => {
            router.push(`/lorcana/singles?trait=${encodeURIComponent(inquire)}`);
            resetInputs();
          }}
          className="game-submit hover:scale-120"
        >
          &nbsp; Submit
        </button>
      </section>
    </section>
  );
}
