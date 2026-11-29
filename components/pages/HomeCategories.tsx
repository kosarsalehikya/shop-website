"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

type Product = {
  id: number;
  title: string;
  price: number;
  thumbnail: string;
  rating: number;
  category: string;
};

const PRODUCT_IDS = [46, 12, 43, 61, 14];

// یک رنگ زرد روشن برای همه‌ی کارت‌ها
const CARD_COLOR = "#F6D96B";

export default function HomeCategories() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const responses = await Promise.all(
          PRODUCT_IDS.map((id) =>
            fetch(`https://dummyjson.com/products/${id}`)
          )
        );

        const productsData = await Promise.all(
          responses.map((res) => {
            if (!res.ok) throw new Error("Failed to fetch product");
            return res.json();
          })
        );

        setProducts(productsData);
      } catch (error) {
        console.error("Error fetching products:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  const smallProducts = products.slice(0, 4);
  const featuredProduct = products[4];

  return (
    <section className="relative w-full overflow-hidden bg-[#3a2a1e] py-20 md:py-32">
      {/* Noise texture */}
      <div
        className="pointer-events-none absolute inset-0 z-0 opacity-[0.06] mix-blend-overlay"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='3'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`,
        }}
      />

      {/* Soft glow */}
      <div className="pointer-events-none absolute -left-32 top-1/3 h-96 w-96 rounded-full bg-[#F6D96B]/10 blur-[120px]" />
      <div className="pointer-events-none absolute -right-32 bottom-0 h-96 w-96 rounded-full bg-[#F6D96B]/5 blur-[120px]" />

      <div className="relative z-10 mx-auto w-[90%] max-w-[1400px]">
        {/* =========================
            Header
        ========================= */}
        <div className="mb-14 grid grid-cols-1 items-end gap-8 md:mb-20 md:grid-cols-12">
          <div className="md:col-span-8">
            <div className="mb-6 flex items-center gap-3 text-[11px] font-medium uppercase tracking-[0.35em] text-[#F6D96B]">
              <span className="h-px w-12 bg-[#F6D96B]" />
              Best sellers · 2024
            </div>

            <h2 className="text-[clamp(2.5rem,6.5vw,6rem)] font-semibold leading-[0.92] tracking-[-0.05em] text-[#F7EEDC]">
              Loved by{" "}
              <em className="font-serif font-normal italic text-[#F6D96B]">
                many
              </em>
              <span className="text-[#F6D96B]">.</span>
            </h2>
          </div>

          <div className="md:col-span-4 md:pb-3">
            <p className="text-sm leading-relaxed text-[#F7EEDC]/65 md:text-base">
              Pieces our community keeps coming back to — chosen for craft,
              comfort, and color.
            </p>

            <Link
              href="/shop"
              className="group mt-5 inline-flex items-center gap-2 text-sm font-medium text-[#F7EEDC] transition-colors hover:text-[#F6D96B]"
            >
              <span className="relative">
                View all pieces
                <span className="absolute -bottom-0.5 left-0 h-px w-full origin-left scale-x-100 bg-[#F7EEDC] transition-transform duration-500 group-hover:scale-x-0" />
                <span className="absolute -bottom-0.5 left-0 h-px w-full origin-left scale-x-0 bg-[#F6D96B] transition-transform delay-150 duration-500 group-hover:scale-x-100" />
              </span>
              <span className="transition-transform duration-300 group-hover:translate-x-1">
                →
              </span>
            </Link>
          </div>
        </div>

        {/* =========================
            Bento grid
        ========================= */}
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-2 lg:gap-6">
          {/* LEFT — 4 small products */}
          <div className="grid grid-cols-2 gap-4 lg:gap-6">
            {loading
              ? Array.from({ length: 4 }).map((_, index) => (
                  <div
                    key={index}
                    className={`aspect-square animate-pulse rounded-[24px] ${
                      index % 1 === 1 ? "lg:translate-y-8" : ""
                    }`}
                    style={{ backgroundColor: CARD_COLOR, opacity: 0.4 }}
                  />
                ))
              : smallProducts.map((product, i) => (
                  <Link
                    key={product.id}
                    href={`/products/${product.id}`}
                    className={`group relative aspect-square overflow-hidden rounded-[24px] ${
                      i % 1 === 1 ? "lg:translate-y-8" : ""
                    }`}
                    style={{ backgroundColor: CARD_COLOR }}
                  >
                    {/* Image */}
                    <img
                      src={product.thumbnail}
                      alt={product.title}
                      loading="lazy"
                      className="absolute inset-0 h-full w-full object-cover transition-all duration-[900ms] ease-[cubic-bezier(.2,.8,.2,1)] group-hover:scale-[1.08]"
                    />

                    {/* Gradient */}
                    <div className="absolute inset-0 bg-gradient-to-t from-[#211812]/75 via-[#211812]/10 to-transparent" />

                    {/* Index number */}
                    <div className="absolute left-5 top-5 font-serif text-xs italic text-[#F7EEDC]">
                      0{i + 1}
                    </div>

                    {/* Rating pill */}
                    <div className="absolute right-5 top-5 rounded-full border border-[#F7EEDC]/40 bg-[#211812]/40 px-2.5 py-1 text-[10px] font-medium text-[#F7EEDC] backdrop-blur-md">
                      ★ {product.rating?.toFixed(1)}
                    </div>

                    {/* Info */}
                    <div className="absolute bottom-0 left-0 right-0 p-5 md:p-6">
                      <h3 className="line-clamp-2 text-sm font-medium leading-tight text-[#F7EEDC] md:text-base">
                        {product.title}
                      </h3>

                      <div className="mt-2 flex items-center justify-between">
                        <span className="text-sm font-semibold text-[#F6D96B] md:text-base">
                          ${product.price}
                        </span>

                        <span className="translate-x-2 text-[#F7EEDC] opacity-0 transition-all duration-500 group-hover:translate-x-0 group-hover:opacity-100">
                          →
                        </span>
                      </div>
                    </div>

                    {/* Hover ring */}
                    <div className="pointer-events-none absolute inset-0 rounded-[24px] ring-1 ring-inset ring-[#F7EEDC]/0 transition-all duration-500 group-hover:ring-[#F6D96B]" />
                  </Link>
                ))}
          </div>

          {/* RIGHT — Featured */}
          {loading ? (
            <div
              className="aspect-square animate-pulse rounded-[24px]"
              style={{ backgroundColor: CARD_COLOR, opacity: 0.4 }}
            />
          ) : featuredProduct ? (
            <Link
              href={`/products/${featuredProduct.id}`}
              className="group relative aspect-square overflow-hidden rounded-[24px]"
              style={{ backgroundColor: CARD_COLOR }}
            >
              {/* Image */}
              <img
                src={featuredProduct.thumbnail}
                alt={featuredProduct.title}
                loading="lazy"
                className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1100ms] ease-[cubic-bezier(.2,.8,.2,1)] group-hover:scale-[1.06]"
              />

              {/* Gradient */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#211812]/90 via-[#211812]/20 to-transparent" />

              {/* Top row */}
              <div className="absolute left-7 right-7 top-7 flex items-center justify-between md:left-9 md:right-9 md:top-9">
                <span className="inline-flex items-center gap-2 rounded-full bg-[#F6D96B] px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.18em] text-[#211812]">
                  <span className="relative flex h-1.5 w-1.5">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#211812] opacity-70" />
                    <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-[#211812]" />
                  </span>
                  Featured
                </span>

                <span className="rounded-full border border-[#F7EEDC]/40 bg-[#211812]/40 px-3 py-1.5 text-[11px] font-medium text-[#F7EEDC] backdrop-blur-md">
                  ★ {featuredProduct.rating?.toFixed(1)}
                </span>
              </div>

              {/* Bottom content */}
              <div className="absolute bottom-0 left-0 right-0 p-7 md:p-9">
                <p className="mb-3 text-[11px] font-medium uppercase tracking-[0.35em] text-[#F6D96B]">
                  {featuredProduct.category}
                </p>

                <h3 className="max-w-[90%] text-2xl font-medium leading-[1.05] text-[#F7EEDC] md:text-4xl">
                  {featuredProduct.title}
                </h3>

                <div className="mt-6 flex items-center justify-between gap-4">
                  <span className="text-lg font-semibold text-[#F6D96B] md:text-xl">
                    ${featuredProduct.price}
                  </span>

                  <span className="inline-flex items-center gap-2 rounded-full border border-[#F7EEDC]/40 px-4 py-2.5 text-xs font-medium text-[#F7EEDC] transition-all duration-500 group-hover:border-[#F6D96B] group-hover:bg-[#F6D96B] group-hover:text-[#211812]">
                    View piece
                    <span className="transition-transform duration-500 group-hover:translate-x-1">
                      →
                    </span>
                  </span>
                </div>
              </div>

              {/* Hover ring */}
              <div className="pointer-events-none absolute inset-0 rounded-[24px] ring-1 ring-inset ring-[#F7EEDC]/0 transition-all duration-500 group-hover:ring-[#F6D96B]" />
            </Link>
          ) : null}
        </div>

        {/* Divider */}
        <div className="mt-20 flex items-center gap-6 md:mt-28">
          <span className="h-px flex-1 bg-[#F7EEDC]/15" />
          <span className="text-[10px] font-medium uppercase tracking-[0.4em] text-[#F7EEDC]/40">
            NOMA · Est. 2010
          </span>
          <span className="h-px flex-1 bg-[#F7EEDC]/15" />
        </div>
      </div>
    </section>
  );
}