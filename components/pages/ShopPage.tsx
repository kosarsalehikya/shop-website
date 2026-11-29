import Link from "next/link";
import type { CSSProperties } from "react";
import { Archivo, Instrument_Sans } from "next/font/google";
import CategoryProducts from "@/components/pages/CategoryProducts";

/* Fonts */

const display = Archivo({
  subsets: ["latin"],
  weight: "800",
  display: "swap",
});

const body = Instrument_Sans({
  subsets: ["latin"],
  weight: ["400", "500"],
  display: "swap",
});

/* Design tokens */

const tokens = {
  "--paper": "#E7E5DE",
  "--ink": "#1B1C19",
  "--muted": "#666A5F",
  "--accent": "#70533D",
} as CSSProperties;

/* Categories */

const CATEGORIES = [
  { slug: "all", label: "All" },
  { slug: "furniture", label: "Furniture" },
  { slug: "home-decoration", label: "Home decoration" },
  { slug: "kitchen-accessories", label: "Kitchen" },
  { slug: "lighting", label: "Lighting" },
  { slug: "bedding-textiles", label: "Bedding & textiles" },
  { slug: "wall-art", label: "Wall art" },
  { slug: "plants-planters", label: "Plants & planters" },
  { slug: "storage-organization", label: "Storage" },
];

function getLabel(slug: string) {
  const found = CATEGORIES.find((c) => c.slug === slug);

  if (found) return found.label;

  return slug.replaceAll("-", " ").replace(/^./, (c) => c.toUpperCase());
}

export const metadata = {
  title: "Shop",
};

type ShopPageProps = {
  searchParams?: Promise<{
    category?: string;
  }>;
};

export default async function ShopPage({ searchParams }: ShopPageProps) {
  const params = await searchParams;
  const category = params?.category ?? "all";

  const isAll = category === "all";
  const label = getLabel(category);

  return (
    <main
      style={tokens}
      className={`${body.className} min-h-screen bg-(--paper) text-(--ink)`}
    >
      {/* Header */}

      <header className="mx-auto max-w-350 px-5 pb-10 pt-12 md:px-10 md:pb-14 md:pt-20">
        <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="mb-5 text-xs font-medium uppercase tracking-[0.14em] text-(--muted)">
              {isAll ? "Furniture for modern living" : "Shop by category"}
            </p>

            <h1
              className={`${display.className} text-[clamp(3.75rem,10vw,9rem)] uppercase leading-[0.86] tracking-[-0.02em]`}
            >
              {isAll ? "The collection" : label}
            </h1>
          </div>

          <p className="max-w-[36ch] text-base leading-7 text-(--muted) md:pb-2">
            Furniture, lighting and objects chosen for how they feel to live
            with, and made to last well beyond a season.
          </p>
        </div>
      </header>

      {/* Category filter */}

      <nav
        aria-label="Product categories"
        className="sticky top-(--header-h,72px) z-20 border-y border-(--ink)/15 bg-(--paper)/90 backdrop-blur"
      >
        <ul className="mx-auto flex max-w-350 gap-1 overflow-x-auto px-5 py-3 md:px-10 [scrollbar-width:none]">
          {CATEGORIES.map((item) => {
            const active = item.slug === category;

            return (
              <li key={item.slug} className="shrink-0">
                <Link
                  href={
                    item.slug === "all"
                      ? "/shop"
                      : `/shop?category=${item.slug}`
                  }
                  aria-current={active ? "page" : undefined}
                  className={`block rounded-full px-4 py-2 text-sm font-medium tracking-[-0.01em] transition-colors duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--accent) ${
                    active
                      ? "bg-(--accent) text-(--paper)"
                      : "text-(--muted) hover:text-(--ink)"
                  }`}
                >
                  {item.label}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>

      {/* Products */}

      <section
        aria-label={`${label} products`}
        className="mx-auto max-w-350 px-5 py-10 md:px-10 md:py-14"
      >
        <CategoryProducts category={category} />
      </section>
    </main>
  );
}
