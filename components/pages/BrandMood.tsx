
"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useLayoutEffect, useRef } from "react";
import { Archivo, Instrument_Sans } from "next/font/google";
import gsap from "gsap";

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

const useIsoLayoutEffect =
  typeof window !== "undefined" ? useLayoutEffect : useEffect;

export default function BrandMood() {
  const root = useRef<HTMLElement | null>(null);

  useIsoLayoutEffect(() => {
    const scope = root.current;
    if (!scope) return;

    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const elements = scope.querySelectorAll(".mood-reveal");

      gsap.from(elements, {
        opacity: 0,
        y: 35,
        duration: 1,
        stagger: 0.15,
        ease: "power3.out",
        scrollTrigger: {
          trigger: scope,
          start: "top 75%",
        },
      });
    });

    return () => mm.revert();
  }, []);

  return (
    <section
      ref={root}
      className="overflow-hidden bg-[#E7E5DE] px-5 py-24 text-[#1B1C19] md:px-10 md:py-32"
    >
      <div className="mx-auto max-w-350">

        <div className="mb-12 flex items-center justify-between">
          <span className={`${body.className} text-xs uppercase tracking-[0.2em] text-[#666A5F]`}>
            The art of living
          </span>

          <span className={`${body.className} text-xs text-[#666A5F]`}>
            01 — Our philosophy
          </span>
        </div>

        <div className="grid items-center gap-12 md:grid-cols-12 md:gap-16">

          <div className="relative order-2 aspect-[4/5] md:order-1 md:col-span-7 md:aspect-[1.15/1]">
            <Image
              src="/light.webp"
              alt="Furniture designed for modern living"
              fill
              sizes="(max-width: 768px) 100vw, 60vw"
              className="mood-reveal object-contain"
            />
          </div>

          <div className="order-1 md:order-2 md:col-span-5">
            <p className={`${body.className} mood-reveal mb-7 text-sm text-[#70533D]`}>
              More than furniture
            </p>

            <h2
              className={`${display.className} mood-reveal text-[clamp(3.5rem,7vw,7rem)] uppercase leading-[0.88] tracking-[-0.055em]`}
            >
              Live
              <br />
              With
              <br />
              Intention.
            </h2>

            <p className={`${body.className} mood-reveal mt-8 max-w-[34ch] text-base leading-7 text-[#666A5F]`}>
              Thoughtful pieces, timeless forms and considered details.
              Create a space that feels unmistakably yours.
            </p>

            <Link
              href="/shop"
              className={`${body.className} mood-reveal mt-10 inline-flex items-center gap-4 border-b border-[#70533D] pb-3 text-sm transition-colors hover:text-[#70533D]`}
            >
              Explore the collection
              <span aria-hidden="true">↗</span>
            </Link>
          </div>
        </div>

        <div className="mood-reveal mt-16 border-t border-[#1B1C19]/20 pt-5">
          <p className={`${body.className} text-xs uppercase tracking-[0.18em] text-[#666A5F]`}>
            Spaces that tell your story.
          </p>
        </div>

      </div>
    </section>
  );
}
