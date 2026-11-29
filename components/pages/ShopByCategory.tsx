
"use client";

import Link from "next/link";
import { Archivo, Instrument_Sans } from "next/font/google";

const display = Archivo({
  subsets: ["latin"],
  weight: "variable",
  display: "swap",
});

const body = Instrument_Sans({
  subsets: ["latin"],
  weight: ["400", "500"],
  display: "swap",
});

const categories = [
  {
    number: "01",
    title: "Furniture",
    description: "Objects to live with.",
    href: "/shop?category=furniture",
  },
  {
    number: "02",
    title: "Home Decor",
    description: "Details that make a difference.",
    href: "/shop?category=home-decoration",
  },
  {
    number: "03",
    title: "Kitchen",
    description: "Made for everyday moments.",
    href: "/shop?category=kitchen-accessories",
  },
];

export default function ShopByCategory() {
  return (
    <section className="bg-[#E7E5DE] px-5 py-24 text-[#1B1C19] md:px-10 md:py-32">
      <div className="mx-auto max-w-350">

        <div className="mb-16 flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <div>
            <p className={`${body.className} mb-6 text-xs uppercase tracking-[0.22em] text-[#70533D]`}>
              Explore our collection
            </p>

            <h2 className={`${display.className} text-[clamp(3.5rem,8vw,8rem)] uppercase leading-[0.85] tracking-[-0.065em]`}>
              Shop by
              <br />
              Category.
            </h2>
          </div>

          <p className={`${body.className} max-w-[30ch] text-sm leading-7 text-[#666A5F]`}>
            Discover thoughtfully selected pieces for every part of your home.
          </p>
        </div>

        <div className="border-t border-[#1B1C19]/25">
          {categories.map((category) => (
            <Link
              key={category.number}
              href={category.href}
              className="group grid grid-cols-[35px_1fr_35px] items-center gap-4 border-b border-[#1B1C19]/25 py-9 transition-colors duration-300 hover:text-[#70533D] md:grid-cols-[70px_1fr_180px_40px] md:py-12"
            >
              <span className={`${body.className} self-start pt-3 text-xs text-[#666A5F]`}>
                {category.number}
              </span>

              <h3 className={`${display.className} text-[clamp(2.3rem,6.5vw,6.5rem)] uppercase leading-none tracking-[-0.055em] transition-transform duration-500 group-hover:translate-x-3`}>
                {category.title}
              </h3>

              <p className={`${body.className} hidden text-sm text-[#666A5F] md:block`}>
                {category.description}
              </p>

              <span className="flex h-9 w-9 items-center justify-center rounded-full border border-[#70533D]/40 text-lg transition-all duration-300 group-hover:rotate-45 group-hover:bg-[#70533D] group-hover:text-[#E7E5DE]">
                ↗
              </span>
            </Link>
          ))}
        </div>

        <div className="mt-8 flex justify-between">
          <span className={`${body.className} text-xs uppercase tracking-[0.15em] text-[#666A5F]`}>
            Find your space
          </span>

          <span className={`${body.className} text-xs text-[#666A5F]`}>
            03 Collections
          </span>
        </div>

      </div>
    </section>
  );
}
