"use client";

import Link from "next/link";
import Image from "next/image";
import { useEffect, useLayoutEffect, useRef } from "react";
import type { CSSProperties } from "react";
import gsap from "gsap";
import { Archivo, Instrument_Sans } from "next/font/google";
import BrandMood from "@/components/pages/BrandMood";

import ShopByCategory from "@/components/pages/ShopByCategory";
import Contact from "@/components/pages/Contact";

/* Fonts */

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

/* Design tokens */

const tokens = {
  "--paper": "#E7E5DE",
  "--ink": "#1B1C19",
  "--muted": "#666A5F",
  "--accent": "#70533D",
} as CSSProperties;

/* SSR-safe layout effect */

const useIsoLayoutEffect =
  typeof window !== "undefined" ? useLayoutEffect : useEffect;

/* Headline */

function Line({ text }: { text: string }) {
  return (
    <span className="block overflow-hidden py-[0.03em]" aria-hidden="true">
      {text.split("").map((char, i) => (
        <span
          key={i}
          className="hero-letter inline-block will-change-transform"
        >
          {char}
        </span>
      ))}
    </span>
  );
}

/* Arrow icon */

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

/* Furniture Banner */

export default function FurnitureBanner() {
  const root = useRef<HTMLElement | null>(null);

  useIsoLayoutEffect(() => {
    const scope = root.current;

    if (!scope) return;

    const q = gsap.utils.selector(scope);
    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const tl = gsap.timeline({
        defaults: {
          ease: "power3.out",
        },
      });

      tl.from(q(".hero-image"), {
        opacity: 0,
        y: 24,
        duration: 1,
        stagger: 0.15,
      })
        .from(
          q(".hero-letter"),
          {
            yPercent: 110,
            duration: 0.9,
            ease: "power4.out",
            stagger: 0.04,
          },
          "-=0.7",
        )
        .from(
          q(".hero-content"),
          {
            opacity: 0,
            y: 12,
            duration: 0.7,
            stagger: 0.1,
          },
          "-=0.5",
        );
    });

    return () => mm.revert();
  }, []);

  return (
    <>
      <section
        ref={root}
        aria-labelledby="hero-title"
        style={tokens}
        className={`${body.className} relative overflow-hidden bg-(--paper) px-5 py-10 text-(--ink) md:h-[calc(100svh-var(--header-h,72px))] md:min-h-155 md:px-10 md:py-8`}
      >
        <div className="mx-auto grid h-full w-full max-w-350 grid-cols-1 gap-10 md:grid-cols-12 md:grid-rows-[auto_minmax(0,1fr)] md:gap-x-10 md:gap-y-8">
          {/* Headline */}

          <div className="flex flex-col justify-end md:col-span-7 md:row-start-1">
            <p className="hero-content mb-5 text-sm text-(--muted)">
              Furniture for modern living
            </p>

            <h1
              id="hero-title"
              aria-label="Make space"
              className={`${display.className} text-[clamp(5rem,11.5vw,11rem)] uppercase leading-[0.88] tracking-[0.005em]`}
            >
              <Line text="Make" />
              <Line text="Space" />
            </h1>
          </div>

          {/* Chair */}

          <div className="relative h-85 sm:h-105 md:col-span-5 md:col-start-8 md:row-span-2 md:row-start-1 md:h-full">
            <div
              aria-hidden="true"
              className="absolute bottom-[6%] left-1/2 h-6 w-3/5 -translate-x-1/2 rounded-[50%] bg-(--ink)/15 blur-xl"
            />

            <Image
              src="/chair.webp"
              alt="Designer lounge chair"
              fill
              priority
              sizes="(max-width: 768px) 100vw, 40vw"
              className="hero-image object-contain"
            />
          </div>

          {/* Supporting content */}

          <div className="grid grid-cols-1 items-end gap-8 sm:grid-cols-2 sm:gap-10 md:col-span-7 md:row-start-2 md:min-h-0 -translate-y-15">
            <h2 className="hero-content max-w-[16ch] text-balance text-3xl font-medium leading-[1.1] tracking-[-0.03em] lg:text-[2.6rem]">
              Make room for the things you love.
            </h2>

            <div className="flex flex-col">
              <p className="hero-content max-w-[42ch] text-[15px] leading-7 text-(--muted)">
                A curated collection of furniture, lighting and home accessories
                that brings warmth and character to every space.
              </p>

              <div className="hero-content mt-8 flex items-center gap-5">
                <Link
                  href="/shop"
                  aria-label="Shop all furniture"
                  className="group flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-(--accent) text-(--paper) transition-colors duration-300 hover:bg-(--ink) focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-(--accent)"
                >
                  <ArrowIcon className="h-5 w-5 transition-transform duration-300 group-hover:rotate-45" />
                </Link>

                <Link
                  href="/shop"
                  className="text-sm font-medium underline decoration-(--ink)/30 underline-offset-[6px] transition-colors hover:decoration-(--ink) focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-(--accent)"
                >
                  Shop the collection
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Brand Mood Section */}

      <BrandMood />

      <ShopByCategory />
      <Contact />
    </>
  );
}
