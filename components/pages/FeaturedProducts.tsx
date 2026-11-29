
"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Archivo, Instrument_Sans } from "next/font/google";

const display = Archivo({
  subsets: ["latin"],
  weight: "variable",
});

const body = Instrument_Sans({
  subsets: ["latin"],
  weight: ["400", "500"],
});

const HOME_CATEGORIES = [
  "furniture",
  "home-decoration",
  "kitchen-accessories",
];

type Product = {
  id: number;
  title: string;
  price: number;
  thumbnail: string;
  category: string;
  rating: number;
};

export default function FeaturedProducts() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function getProducts() {
      try {
        const response = await fetch(
          "https://dummyjson.com/products?limit=0"
        );

        if (!response.ok) {
          throw new Error("Failed to fetch products");
        }

        const data = await response.json();

        const filtered = data.products
          .filter((product: Product) =>
            HOME_CATEGORIES.includes(product.category)
          )
          .sort(
            (a: Product, b: Product) => b.rating - a.rating
          )
          .slice(0, 4);

        setProducts(filtered);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    }

    getProducts();
  }, []);

  return (
    <section className="bg-[#E7E5DE] px-5 py-24 text-[#1B1C19] md:px-10 md:py-32">
      <div className="mx-auto max-w-350">

        <div className="mb-12 flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className={`${body.className} mb-4 text-xs uppercase tracking-[0.2em] text-[#70533D]`}>
              Selected for your space
            </p>

            <h2 className={`${display.className} text-5xl uppercase leading-none tracking-[-0.05em] md:text-7xl`}>
              Featured
              <br />
              Products.
            </h2>
          </div>

          <Link
            href="/shop"
            className={`${body.className} border-b border-[#70533D] pb-2 text-sm transition-colors hover:text-[#70533D]`}
          >
            View all products ↗
          </Link>
        </div>

        {loading ? (
          <p className={`${body.className} py-16 text-center text-[#666A5F]`}>
            Loading products...
          </p>
        ) : products.length === 0 ? (
          <p className={`${body.className} py-16 text-center text-[#666A5F]`}>
            No products available.
          </p>
        ) : (
          <div className="grid grid-cols-1 gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
            {products.map((product, index) => (
              <Link
                key={product.id}
                href={`/shop/${product.category}/products/${product.id}`}
                className="group block"
              >
                <div className="relative flex aspect-[4/5] items-center justify-center overflow-hidden bg-[#DEDBD2] p-5">
                  <Image
                    src={product.thumbnail}
                    alt={product.title}
                    fill
                    unoptimized
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    className="object-contain p-5 transition-transform duration-700 group-hover:scale-105"
                  />

                  <span className={`${body.className} absolute left-4 top-4 text-xs text-[#666A5F]`}>
                    0{index + 1}
                  </span>

                  <span className="absolute bottom-4 right-4 flex h-10 w-10 items-center justify-center rounded-full bg-[#70533D] text-[#E7E5DE] opacity-0 transition-all duration-300 group-hover:opacity-100">
                    ↗
                  </span>
                </div>

                <div className="mt-5 flex items-start justify-between gap-3">
                  <div>
                    <h3 className={`${body.className} text-base font-medium`}>
                      {product.title}
                    </h3>

                    <p className={`${body.className} mt-2 text-xs text-[#666A5F]`}>
                      {product.category.replaceAll("-", " ")}
                    </p>
                  </div>

                  <span className={`${body.className} shrink-0 text-sm`}>
                    ${product.price}
                  </span>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
