"use client";

import { useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";
import ShopSidebar from "@/components/ShopSidebar";

const useIsoLayoutEffect =
  typeof window !== "undefined" ? useLayoutEffect : useEffect;

type Product = {
  id: number;
  title: string;
  description: string;
  price: number;
  thumbnail: string;
  rating: number;
  category: string;
};

type CategoryProductsProps = {
  category?: string;
};

type ApiResponse = {
  products: Product[];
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

const categoryNames: Record<string, string> = Object.fromEntries(
  categories.map((item) => [item.slug, item.name]),
);

// Only these API categories belong to this home store.
const HOME_CATEGORIES = ["furniture", "home-decoration", "kitchen-accessories"];

const FOCUS =
  "focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-(--accent)";

function getShopCategory(product: Product): string | null {
  const category = product.category.toLowerCase();

  const text = `${product.title} ${product.description}`.toLowerCase();

  if (category === "furniture") return "furniture";

  if (category === "kitchen-accessories") {
    return "kitchen-accessories";
  }

  if (category === "home-decoration") {
    if (
      /lamp|lighting|chandelier|lantern|bulb|ceiling light|table lamp/.test(
        text,
      )
    ) {
      return "lighting";
    }

    if (/plant|planter|flower pot|plant pot|houseplant|succulent/.test(text)) {
      return "plants-planters";
    }

    if (
      /wall art|wall decor|painting|poster|canvas|wall hanging|wall print/.test(
        text,
      )
    ) {
      return "wall-art";
    }

    if (
      /bedding|bedsheet|duvet|pillow|blanket|towel|curtain|textile|cushion|comforter|quilt/.test(
        text,
      )
    ) {
      return "bedding-textiles";
    }

    if (
      /storage|organizer|organiser|basket|storage box|container|shelf|rack|cabinet|drawer/.test(
        text,
      )
    ) {
      return "storage-organization";
    }

    return "home-decoration";
  }

  if (categoryNames[category] && category !== "all") {
    return category;
  }

  return null;
}

export default function CategoryProducts({
  category = "all",
}: CategoryProductsProps) {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [retry, setRetry] = useState(0);

  const [minPrice, setMinPrice] = useState("");
  const [maxPrice, setMaxPrice] = useState("");
  const [minRating, setMinRating] = useState("");
  const [sort, setSort] = useState("default");

  const cardsRef = useRef<HTMLUListElement | null>(null);

  /* Fetch products */

  useEffect(() => {
    const controller = new AbortController();

    async function fetchProducts() {
      setLoading(true);
      setError("");

      try {
        const response = await fetch("https://dummyjson.com/products?limit=0", {
          signal: controller.signal,
        });

        if (!response.ok) {
          throw new Error("Failed to fetch products");
        }

        const data: ApiResponse = await response.json();

        setProducts(data.products);
      } catch (err) {
        if (err instanceof Error && err.name === "AbortError") {
          return;
        }

        setError("We couldn't load the products. Please try again.");
        setProducts([]);
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    fetchProducts();

    return () => controller.abort();
  }, [retry]);

  /* Filter and sort products */

  const filteredProducts = useMemo(() => {
    let result = products.filter((product) => {
      const isHomeProduct = HOME_CATEGORIES.includes(
        product.category.toLowerCase(),
      );

      const shopCategory = getShopCategory(product);

      const matchesCategory =
        isHomeProduct && (category === "all" || shopCategory === category);

      const matchesMinPrice =
        minPrice === "" || product.price >= Number(minPrice);

      const matchesMaxPrice =
        maxPrice === "" || product.price <= Number(maxPrice);

      const matchesRating =
        minRating === "" || product.rating >= Number(minRating);

      return (
        matchesCategory && matchesMinPrice && matchesMaxPrice && matchesRating
      );
    });

    if (sort === "price-low") {
      result.sort((a, b) => a.price - b.price);
    } else if (sort === "price-high") {
      result.sort((a, b) => b.price - a.price);
    } else if (sort === "rating") {
      result.sort((a, b) => b.rating - a.rating);
    } else if (sort === "name") {
      result.sort((a, b) => a.title.localeCompare(b.title));
    }

    return result;
  }, [products, category, minPrice, maxPrice, minRating, sort]);

  /* Product animation */

  useIsoLayoutEffect(() => {
    const list = cardsRef.current;

    if (loading || !list) return;

    const cards = list.querySelectorAll(".product-card");
    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.fromTo(
        cards,
        {
          y: 16,
          opacity: 0,
        },
        {
          y: 0,
          opacity: 1,
          duration: 0.6,
          stagger: 0.05,
          ease: "power3.out",
          clearProps: "transform,opacity",
        },
      );
    });

    return () => mm.revert();
  }, [loading, filteredProducts]);

  /* Reset filters when category changes */

  useEffect(() => {
    setMinPrice("");
    setMaxPrice("");
    setMinRating("");
    setSort("default");
  }, [category]);

  function resetFilters() {
    setMinPrice("");
    setMaxPrice("");
    setMinRating("");
    setSort("default");
  }

  const currentCategory = categoryNames[category] ?? "All Products";

  return (
    <div className="w-full">
      <ShopSidebar
        category={category}
        minPrice={minPrice}
        maxPrice={maxPrice}
        minRating={minRating}
        sort={sort}
        onMinPriceChange={setMinPrice}
        onMaxPriceChange={setMaxPrice}
        onMinRatingChange={setMinRating}
        onSortChange={setSort}
        onReset={resetFilters}
      />

      <p
        role="status"
        className="mb-8 text-xs font-medium uppercase tracking-[0.12em] text-(--muted)"
      >
        {loading
          ? "Loading products..."
          : `${filteredProducts.length} ${
              filteredProducts.length === 1 ? "product" : "products"
            } in ${currentCategory.toLowerCase()}`}
      </p>

      {loading && (
        <ul
          aria-hidden="true"
          className="grid grid-cols-2 gap-x-4 gap-y-12 md:grid-cols-3 md:gap-x-6 md:gap-y-16 xl:grid-cols-4"
        >
          {Array.from({ length: 8 }).map((_, index) => (
            <li key={index} className="animate-pulse">
              <div className="aspect-4/5 rounded-xl bg-(--ink)/8" />
              <div className="mt-4 h-3 w-1/3 rounded bg-(--ink)/8" />
              <div className="mt-2 h-4 w-3/4 rounded bg-(--ink)/8" />
            </li>
          ))}
        </ul>
      )}

      {!loading && error && (
        <div className="border-t border-(--ink)/15 py-16">
          <h2 className="text-2xl font-medium tracking-[-0.03em]">
            Something went wrong
          </h2>

          <p className="mt-3 max-w-[42ch] text-[15px] leading-7 text-(--muted)">
            {error}
          </p>

          <button
            type="button"
            onClick={() => setRetry((current) => current + 1)}
            className={`mt-8 h-14 rounded-full bg-(--accent) px-8 text-sm font-medium text-(--paper) transition-colors duration-300 hover:bg-(--ink) ${FOCUS}`}
          >
            Try again
          </button>
        </div>
      )}

      {!loading && !error && filteredProducts.length === 0 && (
        <div className="border-t border-(--ink)/15 py-16">
          <h2 className="text-2xl font-medium tracking-[-0.03em]">
            No products found
          </h2>

          <p className="mt-3 max-w-[42ch] text-[15px] leading-7 text-(--muted)">
            Try changing your filters or choosing another category.
          </p>

          <button
            type="button"
            onClick={resetFilters}
            className={`mt-8 h-14 rounded-full bg-(--accent) px-8 text-sm font-medium text-(--paper) transition-colors duration-300 hover:bg-(--ink) ${FOCUS}`}
          >
            Clear filters
          </button>
        </div>
      )}

      {!loading && !error && filteredProducts.length > 0 && (
        <ul
          ref={cardsRef}
          className="grid grid-cols-2 gap-x-4 gap-y-12 md:grid-cols-3 md:gap-x-6 md:gap-y-16 xl:grid-cols-4"
        >
          {filteredProducts.map((product) => {
            const shopCategory = getShopCategory(product);

            const label =
              categoryNames[shopCategory ?? ""] ??
              product.category.replaceAll("-", " ");

            return (
              <li key={product.id} className="product-card">
                <Link
                  href={`/shop/${product.category}/products/${product.id}`}
                  className={`group block ${FOCUS}`}
                >
                  <div className="relative aspect-4/5 overflow-hidden rounded-xl bg-(--ink)/6">
                    <Image
                      src={product.thumbnail}
                      alt={product.title}
                      fill
                      unoptimized
                      sizes="(max-width: 768px) 50vw, (max-width: 1280px) 33vw, 25vw"
                      className="object-contain p-8 transition-transform duration-700 ease-out group-hover:scale-105"
                    />
                  </div>

                  <p className="mt-4 text-[11px] font-medium uppercase tracking-[0.14em] text-(--muted)">
                    {label}
                  </p>

                  <div className="mt-1.5 flex items-baseline justify-between gap-4">
                    <h3 className="line-clamp-1 text-base font-medium tracking-[-0.01em]">
                      {product.title}
                    </h3>

                    <span className="shrink-0 text-base tabular-nums">
                      ${product.price.toFixed(2)}
                    </span>
                  </div>

                  <p className="mt-1 text-sm text-(--muted)">
                    <span aria-hidden="true">★ </span>
                    {product.rating.toFixed(1)}
                  </p>
                </Link>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
