
"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

type ShopSidebarProps = {
  category: string;
  minPrice: string;
  maxPrice: string;
  minRating: string;
  sort: string;
  onMinPriceChange: (value: string) => void;
  onMaxPriceChange: (value: string) => void;
  onMinRatingChange: (value: string) => void;
  onSortChange: (value: string) => void;
  onReset: () => void;
};

const categories = [
  { slug: "all", name: "All Products" },
  { slug: "furniture", name: "Furniture" },
  { slug: "home-decoration", name: "Home Decoration" },
  { slug: "kitchen-accessories", name: "Kitchen Accessories" },
  { slug: "lighting", name: "Lighting" },
  { slug: "bedding-textiles", name: "Bedding & Textiles" },
  { slug: "wall-art", name: "Wall Art" },
  { slug: "plants-planters", name: "Plants & Planters" },
  { slug: "storage-organization", name: "Storage & Organization" },
];

export default function ShopSidebar({
  category,
  minPrice,
  maxPrice,
  minRating,
  sort,
  onMinPriceChange,
  onMaxPriceChange,
  onMinRatingChange,
  onSortChange,
  onReset,
}: ShopSidebarProps) {
  const [isOpen, setIsOpen] = useState(false);
  const router = useRouter();

  useEffect(() => {
    function openSidebar() {
      setIsOpen(true);
    }

    window.addEventListener("open-shop-sidebar", openSidebar);

    return () => {
      window.removeEventListener("open-shop-sidebar", openSidebar);
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "";

    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  function changeCategory(slug: string) {
    onReset();
    setIsOpen(false);

    router.push(
      slug === "all" ? "/shop" : `/shop?category=${slug}`
    );
  }

  const headingClass =
    "mb-4 text-[11px] uppercase tracking-[0.2em] text-[#70533D]";

  const selectClass =
    "w-full appearance-none border-b border-[#1B1C19]/20 bg-transparent py-3 text-sm text-[#1B1C19] outline-none focus:border-[#70533D]";

  return (
    <>
      {isOpen && (
        <button
          type="button"
          aria-label="Close filters"
          className="fixed inset-0 z-[110] bg-[#1B1C19]/40 backdrop-blur-[2px]"
          onClick={() => setIsOpen(false)}
        />
      )}

      <aside
        className={`fixed right-0 top-0 z-[120] flex h-dvh w-[88%] max-w-[420px] flex-col overflow-y-auto bg-[#E7E5DE] px-7 py-8 text-[#1B1C19] shadow-2xl transition-transform duration-500 ease-in-out md:px-10 ${
          isOpen ? "translate-x-0" : "translate-x-full"
        }`}
        aria-hidden={!isOpen}
      >
        {/* Header */}
        <div className="mb-10 flex items-center justify-between border-b border-[#1B1C19]/20 pb-6">
          <div>
            <p className="mb-2 text-[10px] uppercase tracking-[0.25em] text-[#70533D]">
              Armania Collection
            </p>
            <h2 className="text-3xl font-medium tracking-[-0.06em]">
              Filters<span className="text-[#70533D]">.</span>
            </h2>
          </div>

          <button
            type="button"
            onClick={() => setIsOpen(false)}
            aria-label="Close filters"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-[#1B1C19]/25 text-2xl transition-colors hover:bg-[#70533D] hover:text-[#E7E5DE]"
          >
            ×
          </button>
        </div>

        {/* Categories */}
        <div className="mb-9">
          <h3 className={headingClass}>01 — Categories</h3>

          <div className="flex flex-col">
            {categories.map((item, index) => (
              <button
                key={item.slug}
                type="button"
                onClick={() => changeCategory(item.slug)}
                aria-pressed={category === item.slug}
                className={`group flex items-center justify-between border-b border-[#1B1C19]/10 py-3 text-left text-sm transition-colors ${
                  category === item.slug
                    ? "text-[#70533D]"
                    : "text-[#1B1C19]/75 hover:text-[#70533D]"
                }`}
              >
                <span className="flex items-center gap-3">
                  <span className="text-[10px] text-[#666A5F]">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  {item.name}
                </span>

                <span
                  className={`text-sm transition-opacity ${
                    category === item.slug
                      ? "opacity-100"
                      : "opacity-0 group-hover:opacity-100"
                  }`}
                >
                  ↗
                </span>
              </button>
            ))}
          </div>
        </div>

        {/* Price */}
        <div className="mb-9">
          <h3 className={headingClass}>02 — Price Range</h3>

          <div className="grid grid-cols-2 gap-5">
            <label className="text-xs text-[#666A5F]">
              Minimum ($)
              <input
                type="number"
                min="0"
                placeholder="0"
                value={minPrice}
                onChange={(e) => onMinPriceChange(e.target.value)}
                className="mt-2 w-full border-b border-[#1B1C19]/20 bg-transparent py-3 text-sm text-[#1B1C19] outline-none focus:border-[#70533D]"
              />
            </label>

            <label className="text-xs text-[#666A5F]">
              Maximum ($)
              <input
                type="number"
                min="0"
                placeholder="Any"
                value={maxPrice}
                onChange={(e) => onMaxPriceChange(e.target.value)}
                className="mt-2 w-full border-b border-[#1B1C19]/20 bg-transparent py-3 text-sm text-[#1B1C19] outline-none focus:border-[#70533D]"
              />
            </label>
          </div>
        </div>

        {/* Rating */}
        <div className="mb-9">
          <h3 className={headingClass}>03 — Minimum Rating</h3>

          <select
            value={minRating}
            onChange={(e) => onMinRatingChange(e.target.value)}
            className={selectClass}
          >
            <option value="">All Ratings</option>
            <option value="3">3+ Stars</option>
            <option value="4">4+ Stars</option>
            <option value="4.5">4.5+ Stars</option>
          </select>
        </div>

        {/* Sort */}
        <div className="mb-9">
          <h3 className={headingClass}>04 — Sort By</h3>

          <select
            value={sort}
            onChange={(e) => onSortChange(e.target.value)}
            className={selectClass}
          >
            <option value="default">Default</option>
            <option value="price-low">Price: Low to High</option>
            <option value="price-high">Price: High to Low</option>
            <option value="rating">Top Rated</option>
            <option value="name">Name: A to Z</option>
          </select>
        </div>

        {/* Actions */}
        <div className="mt-auto flex flex-col gap-4 border-t border-[#1B1C19]/20 pt-6">
          <button
            type="button"
            onClick={onReset}
            className="text-left text-xs uppercase tracking-[0.15em] text-[#666A5F] transition-colors hover:text-[#70533D]"
          >
            Reset all filters ↺
          </button>

          <button
            type="button"
            onClick={() => setIsOpen(false)}
            className="flex w-full items-center justify-between bg-[#1B1C19] px-6 py-4 text-xs uppercase tracking-[0.15em] text-[#E7E5DE] transition-colors hover:bg-[#70533D]"
          >
            Show Products
            <span>↗</span>
          </button>
        </div>
      </aside>
    </>
  );
}
