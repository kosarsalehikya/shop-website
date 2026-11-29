"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import type { CSSProperties } from "react";
import Link from "next/link";
import Image from "next/image";
import gsap from "gsap";
import { Archivo, Instrument_Sans } from "next/font/google";
import { useCart } from "@/app/context/CartContext";

/* Fonts (same pair as the hero and shop page) */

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

/* Design tokens (same as the hero and shop page) */

const tokens = {
  "--paper": "#E7E5DE",
  "--ink": "#1B1C19",
  "--muted": "#666A5F",
  "--accent": "#46563F",
} as CSSProperties;

/* SSR-safe layout effect */

const useIsoLayoutEffect =
  typeof window !== "undefined" ? useLayoutEffect : useEffect;

type Product = {
  id: number;
  title: string;
  description: string;
  price: number;
  discountPercentage: number;
  rating: number;
  stock: number;
  brand: string;
  category: string;
  thumbnail: string;
  images: string[];
};

type ProductDetailsProps = {
  productId: string;
};

const SHELL =
  "min-h-[calc(100svh-var(--header-h,72px))] bg-(--paper) text-(--ink)";

const FOCUS =
  "focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-(--accent)";

function ArrowIcon({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 16 16"
      width="16"
      height="16"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <path d="M4.5 11.5 11.5 4.5M5.5 4.5h6v6" />
    </svg>
  );
}

function BackIcon() {
  return (
    <svg
      viewBox="0 0 16 16"
      width="16"
      height="16"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M13 8H3M7.5 3.5 3 8l4.5 4.5" />
    </svg>
  );
}

export default function ProductDetails({ productId }: ProductDetailsProps) {
  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [selectedImage, setSelectedImage] = useState("");
  const [quantity, setQuantity] = useState(1);
  const [isAdded, setIsAdded] = useState(false);

  const { addToCart } = useCart();

  const page = useRef<HTMLDivElement | null>(null);

  /* Fetch product */

  useEffect(() => {
    const controller = new AbortController();

    async function fetchProduct() {
      try {
        setLoading(true);
        setError("");
        setProduct(null);
        setSelectedImage("");
        setQuantity(1);
        setIsAdded(false);

        const response = await fetch(
          `https://dummyjson.com/products/${productId}`,
          { signal: controller.signal }
        );

        if (!response.ok) {
          throw new Error("Product not found");
        }

        const data: Product = await response.json();

        setProduct(data);
        setSelectedImage(data.thumbnail);
      } catch (err) {
        if (err instanceof Error && err.name === "AbortError") return;

        setError("We couldn't load this product. Please try again.");
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    fetchProduct();

    return () => controller.abort();
  }, [productId]);

  /* One orchestrated entrance: image first, then the details */

  useIsoLayoutEffect(() => {
    const scope = page.current;
    if (!product || !scope) return;

    const q = gsap.utils.selector(scope);
    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

      tl.from(q(".product-image"), {
        opacity: 0,
        y: 24,
        duration: 1,
      }).from(
        q(".product-animate"),
        {
          opacity: 0,
          y: 12,
          duration: 0.7,
          stagger: 0.08,
        },
        "-=0.6"
      );
    });

    return () => mm.revert();
  }, [product]);

  /* Loading */

  if (loading) {
    return (
      <div
        style={tokens}
        className={`${body.className} ${SHELL} flex items-center justify-center`}
      >
        <p role="status" className="animate-pulse text-sm text-(--muted)">
          Loading product…
        </p>
      </div>
    );
  }

  /* Error */

  if (error || !product) {
    return (
      <div
        style={tokens}
        className={`${body.className} ${SHELL} flex items-center justify-center px-5 text-center`}
      >
        <div>
          <h2
            className={`${display.className} text-5xl uppercase leading-[0.9]`}
          >
            Not found
          </h2>

          <p className="mt-4 text-(--muted)">
            {error || "This product doesn't exist."}
          </p>

          <Link
            href="/shop"
            className={`mt-8 inline-flex h-14 items-center rounded-full bg-(--accent) px-8 text-sm font-medium text-(--paper) transition-colors duration-300 hover:bg-(--ink) ${FOCUS}`}
          >
            Back to shop
          </Link>
        </div>
      </div>
    );
  }

  const currentProduct: Product = product;

  const images =
    currentProduct.images?.length > 0
      ? currentProduct.images
      : [currentProduct.thumbnail];

  const categoryName = currentProduct.category.replaceAll("-", " ");

  const hasDiscount = currentProduct.discountPercentage >= 1;
  const originalPrice =
    currentProduct.price / (1 - currentProduct.discountPercentage / 100);

  const outOfStock = currentProduct.stock <= 0;
  const lowStock = !outOfStock && currentProduct.stock <= 5;

  /* Quantity */

  function decreaseQuantity() {
    setQuantity((prev) => Math.max(1, prev - 1));
    setIsAdded(false);
  }

  function increaseQuantity() {
    setQuantity((prev) => Math.min(currentProduct.stock, prev + 1));
    setIsAdded(false);
  }

  /* Cart */

  function handleAddToCart() {
    if (outOfStock) return;

    for (let i = 0; i < quantity; i++) {
      addToCart({
        id: currentProduct.id,
        title: currentProduct.title,
        price: currentProduct.price,
        thumbnail: currentProduct.thumbnail,
        stock: currentProduct.stock,
      });
    }

    setIsAdded(true);
  }

  return (
    <div
      ref={page}
      style={tokens}
      className={`${body.className} ${SHELL} px-5 py-8 md:px-10 md:py-10`}
    >
      <div className="mx-auto max-w-350">
        {/* ── Back link ───────────────────────────────────────── */}
        <Link
          href={`/shop/${currentProduct.category}`}
          className={`product-animate mb-8 inline-flex items-center gap-2 text-sm font-medium capitalize text-(--muted) transition-colors duration-300 hover:text-(--ink) ${FOCUS}`}
        >
          <BackIcon />
          {categoryName}
        </Link>

        <div className="grid gap-10 lg:grid-cols-12 lg:gap-14">
          {/* ── Gallery ───────────────────────────────────────── */}
          <section
            aria-label="Product images"
            className="product-image flex flex-col gap-5 lg:col-span-7"
          >
            <div className="relative h-90 sm:h-125 lg:h-155">
              {/* soft ground shadow so the cut-out sits on the floor */}
              <div
                aria-hidden="true"
                className="absolute bottom-[4%] left-1/2 h-6 w-3/5 -translate-x-1/2 rounded-[50%] bg-(--ink)/15 blur-xl"
              />

              <Image
                src={selectedImage || currentProduct.thumbnail}
                alt={currentProduct.title}
                fill
                unoptimized
                priority
                sizes="(max-width: 1024px) 100vw, 58vw"
                className="object-contain"
              />
            </div>

            {images.length > 1 && (
              <ul className="flex flex-wrap justify-center gap-3">
                {images.slice(0, 5).map((image, index) => {
                  const active = selectedImage === image;

                  return (
                    <li key={image + index}>
                      <button
                        type="button"
                        onClick={() => setSelectedImage(image)}
                        aria-label={`View product image ${index + 1}`}
                        aria-pressed={active}
                        className={`relative block h-16 w-16 overflow-hidden rounded-xl border transition-colors duration-300 sm:h-20 sm:w-20 ${FOCUS} ${
                          active
                            ? "border-(--accent)"
                            : "border-(--ink)/15 hover:border-(--ink)/50"
                        }`}
                      >
                        <Image
                          src={image}
                          alt=""
                          fill
                          unoptimized
                          sizes="80px"
                          className="object-contain p-2"
                        />
                      </button>
                    </li>
                  );
                })}
              </ul>
            )}
          </section>

          {/* ── Details ───────────────────────────────────────── */}
          <section className="flex flex-col lg:col-span-5 lg:pt-4">
            <p className="product-animate mb-4 text-sm capitalize text-(--muted)">
              {categoryName}
              <span aria-hidden="true"> · </span>
              Rated {currentProduct.rating} out of 5
            </p>

            <h1
              className={`${display.className} product-animate text-[clamp(2.5rem,5.5vw,4.75rem)] uppercase leading-[0.92] tracking-[0.005em]`}
            >
              {currentProduct.title}
            </h1>

            <p className="product-animate mt-6 max-w-[52ch] text-[15px] leading-7 text-(--muted)">
              {currentProduct.description}
            </p>

            {/* Price */}
            <div className="product-animate mt-8 flex flex-wrap items-baseline gap-x-4 gap-y-1">
              <span className="text-4xl font-medium tracking-[-0.03em] md:text-5xl">
                ${currentProduct.price.toFixed(2)}
              </span>

              {hasDiscount && (
                <>
                  <span className="text-base text-(--muted) line-through">
                    ${originalPrice.toFixed(2)}
                  </span>

                  <span className="text-sm font-medium text-(--accent)">
                    Save {Math.round(currentProduct.discountPercentage)}%
                  </span>
                </>
              )}
            </div>

            {/* Specs */}
            <dl className="product-animate mt-8 divide-y divide-(--ink)/15 border-y border-(--ink)/15 text-sm">
              <div className="flex items-center justify-between py-4">
                <dt className="text-(--muted)">Brand</dt>
                <dd className="font-medium">{currentProduct.brand || "N/A"}</dd>
              </div>

              <div className="flex items-center justify-between py-4">
                <dt className="text-(--muted)">Availability</dt>
                <dd
                  className={`font-medium ${
                    lowStock ? "text-(--accent)" : ""
                  }`}
                >
                  {outOfStock
                    ? "Out of stock"
                    : lowStock
                      ? `Only ${currentProduct.stock} left`
                      : "In stock"}
                </dd>
              </div>
            </dl>

            {/* Actions */}
            <div className="product-animate mt-8 flex flex-wrap items-center gap-3">
              <div
                role="group"
                aria-label="Quantity"
                className="flex h-14 items-center gap-5 rounded-full border border-(--ink)/20 px-5"
              >
                <button
                  type="button"
                  onClick={decreaseQuantity}
                  disabled={quantity <= 1}
                  aria-label="Decrease quantity"
                  className={`text-xl transition-opacity hover:opacity-50 disabled:opacity-30 ${FOCUS}`}
                >
                  −
                </button>

                <span
                  aria-live="polite"
                  className="min-w-5 text-center text-base font-medium"
                >
                  {quantity}
                </span>

                <button
                  type="button"
                  onClick={increaseQuantity}
                  disabled={quantity >= currentProduct.stock}
                  aria-label="Increase quantity"
                  className={`text-xl transition-opacity hover:opacity-50 disabled:opacity-30 ${FOCUS}`}
                >
                  +
                </button>
              </div>

              <button
                type="button"
                onClick={handleAddToCart}
                disabled={outOfStock}
                className={`group flex h-14 min-w-52 flex-1 items-center justify-center gap-3 rounded-full px-7 text-sm font-medium text-(--paper) transition-colors duration-300 disabled:cursor-not-allowed disabled:bg-(--ink)/30 ${FOCUS} ${
                  isAdded
                    ? "bg-(--ink)"
                    : "bg-(--accent) hover:bg-(--ink)"
                }`}
              >
                <span aria-live="polite">
                  {outOfStock
                    ? "Out of stock"
                    : isAdded
                      ? "Added to cart"
                      : "Add to cart"}
                </span>

                {!outOfStock && (
                  <ArrowIcon className="h-4 w-4 transition-transform duration-300 group-hover:rotate-45" />
                )}
              </button>
            </div>

            <Link
              href="/shop"
              className={`product-animate mt-8 w-fit text-sm font-medium underline decoration-(--ink)/30 underline-offset-[6px] transition-colors hover:decoration-(--ink) ${FOCUS}`}
            >
              Keep browsing
            </Link>
          </section>
        </div>
      </div>
    </div>
  );
}