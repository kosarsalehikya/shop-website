
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCart } from "@/app/context/CartContext";

const PAPER = "#E7E5DE";
const INK = "#1B1C19";
const ACCENT = "#46563F";

export default function Header() {
  const { cartCount } = useCart();
  const pathname = usePathname();

  const isShopPage = pathname.startsWith("/shop");

  function openFilters() {
    window.dispatchEvent(new Event("open-shop-sidebar"));
  }

  return (
    <header
      className="relative z-50 w-full border-b border-black/10"
      style={{ background: PAPER, color: INK }}
    >
      <div className="mx-auto flex h-[76px] max-w-[1500px] items-center justify-between px-5 md:px-10">

        {/* Logo */}
        <Link
          href="/"
          className="text-3xl font-bold tracking-[-0.07em] transition-opacity hover:opacity-60"
        >
          Noma<span style={{ color: ACCENT }}>.</span>
        </Link>

        {/* Navigation */}
        <nav className="flex items-center gap-5 md:gap-10">
          <Link
            href="/"
            className="text-sm transition-colors hover:opacity-60"
          >
            Home
          </Link>

          <Link
            href="/shop"
            className="text-sm transition-colors hover:opacity-60"
          >
            Shop
          </Link>

          <Link
            href="/contact"
            className="text-sm transition-colors hover:opacity-60"
          >
            Contact
          </Link>
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-3">

          {/* Filter Button */}
          {isShopPage && (
            <button
              type="button"
              onClick={openFilters}
              aria-label="Open filters"
              className="flex h-10 items-center gap-2 border border-black/20 px-3 text-sm transition-all duration-300 hover:border-[#46563F] hover:bg-[#46563F] hover:text-[#E7E5DE]"
            >
              <svg
                width="17"
                height="17"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
              >
                <path d="M4 7h16M7 12h10m-7 5h4" />
              </svg>
              <span>Filter</span>
            </button>
          )}

          {/* Cart */}
          <Link
            href="/cart"
            aria-label={`Shopping cart, ${cartCount} items`}
            className="relative flex h-10 w-10 items-center justify-center transition-colors hover:text-[#46563F]"
          >
            <svg
              width="23"
              height="23"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <circle cx="9" cy="21" r="1" />
              <circle cx="20" cy="21" r="1" />
              <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
            </svg>

            {cartCount > 0 && (
              <span
                className="absolute right-0 top-0 flex h-5 min-w-5 items-center justify-center rounded-full px-1 text-[10px] font-semibold"
                style={{
                  background: ACCENT,
                  color: PAPER,
                }}
              >
                {cartCount}
              </span>
            )}
          </Link>
        </div>
      </div>
    </header>
  );
}
