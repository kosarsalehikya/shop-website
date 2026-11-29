
"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function About() {
  const sectionRef = useRef<HTMLElement>(null);
  const profileImageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const profileImage = profileImageRef.current;

    if (!section) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: "top 75%",
          once: true,
        },
      });

      gsap.set(
        [
          ".about-label",
          ".about-title",
          ".about-description",
          ".about-column",
          ".about-currently",
        ],
        {
          opacity: 0,
          y: 20,
        }
      );

      tl.to(".about-label", {
        opacity: 1,
        y: 0,
        duration: 0.5,
        ease: "power3.out",
      })
        .to(
          ".about-title",
          {
            opacity: 1,
            y: 0,
            duration: 0.7,
            ease: "power3.out",
          },
          "-=0.25"
        )
        .to(
          ".about-description",
          {
            opacity: 1,
            y: 0,
            duration: 0.6,
            ease: "power3.out",
          },
          "-=0.35"
        )
        .to(
          ".about-column",
          {
            opacity: 1,
            y: 0,
            duration: 0.6,
            stagger: 0.1,
            ease: "power3.out",
          },
          "-=0.25"
        )
        .to(
          ".about-currently",
          {
            opacity: 1,
            y: 0,
            duration: 0.6,
            ease: "power3.out",
          },
          "-=0.3"
        );

      // PROFILE IMAGE — ScrollTrigger
      if (profileImage) {
        gsap.to(profileImage, {
          scale: 1.24,
          duration: 0.7,
          ease: "power3.out",
          scrollTrigger: {
            trigger: section,
            start: "top center",
            toggleActions: "play reverse play reverse",
          },
        });
      }
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative min-h-screen overflow-hidden bg-[#fff9f0] px-6 py-12 md:px-10 md:py-14 lg:h-screen lg:min-h-0 lg:px-16 lg:py-10"
    >
      {/* Subtle background */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-[0.16]
        [background-image:radial-gradient(#2B1300_1px,transparent_1px)]
        [background-size:24px_24px]"
      />

      <div className="relative mx-auto grid h-full max-w-7xl grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">

        {/* =========================
            LEFT — PROFILE
        ========================== */}

        <aside className="lg:col-span-5">
          <div className="relative mx-auto w-full max-w-[390px]">

            {/* Main card */}
            <div className="rounded-[28px] border border-[#2B1300]/8 bg-white/35 p-5 shadow-[0_20px_60px_-35px_rgba(43,19,0,0.35)] backdrop-blur-md md:p-6">

              {/* Top bar */}
              <div className="mb-5 flex items-center justify-between">
                <div className="flex items-center gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-full bg-[#FF5F57]" />
                  <span className="h-2.5 w-2.5 rounded-full bg-[#FEBC2E]" />
                  <span className="h-2.5 w-2.5 rounded-full bg-[#28C840]" />

                  <span className="text-[11px] font-medium tracking-wide text-[#2B1300]/45">
                    ~/mahshid.profile
                  </span>
                </div>

              
              </div>

              {/* =========================
                  PROFILE IMAGE
              ========================== */}

              <div className="relative mx-auto h-[250px] w-[250px] md:h-[270px] md:w-[270px]">

                {/* Orange Circle */}
                <div className="absolute inset-0 rounded-full bg-[#FF7A1A] shadow-[0_0_0_8px_rgba(255,122,26,0.08),0_25px_50px_-25px_rgba(255,122,26,0.5)]" />

                {/* Original Clip Path */}
                <div
                  className="
                    absolute inset-0 z-10
                    [clip-path:path('M0,-1000_L250,-1000_L250,125_A125,125,0,0,1,0,125_Z')]
                    md:[clip-path:path('M0,-1000_L270,-1000_L270,135_A135,135,0,0,1,0,135_Z')]
                  "
                >
                  <div
                    ref={profileImageRef}
                    className="
                      absolute left-1/2 top-[35%]
                      h-[350px] w-[280px]
                      -translate-x-1/2 -translate-y-1/2
                      will-change-transform
                      md:h-[380px] md:w-[305px]
                    "
                  >
                    <Image
                      src="/me.webp"
                      alt="Mahshid"
                      fill
                      priority
                      unoptimized
                      sizes="200px"
                      className="object-contain"
                    />
                  </div>
                </div>
              </div>

              {/* Profile Info */}
              <div className="mt-7 flex flex-col items-center text-center">

                <h3 className="text-2xl font-bold tracking-tight text-[#2B1300]">
                  Mahshid
                </h3>

                <p className="mt-1.5 text-[11px] font-medium uppercase tracking-[0.2em] text-[#FF2D87]">
                  Frontend Developer
                </p>

                <div className="my-5 h-px w-full bg-[#2B1300]/10" />

                {/* Profile Details */}
                <div className="grid w-full grid-cols-3 gap-2">

                  <div className="rounded-xl border border-[#2B1300]/7 bg-white/35 px-2 py-3.5 transition duration-300 hover:bg-white/60">
                    <p className="text-[9px] font-medium uppercase tracking-[0.14em] text-[#2B1300]/40">
                      ALWAYS
                    </p>

                    <p className="mt-1 text-[13px] font-semibold text-[#2B1300]">
                      Experimenting
                    </p>
                  </div>

                  <div className="rounded-xl border border-[#2B1300]/7 bg-white/35 px-2 py-3.5 transition duration-300 hover:bg-white/60">
                    <p className="text-[9px] font-medium uppercase tracking-[0.14em] text-[#2B1300]/40">
                      I Believe
                    </p>

                    <p className="mt-1 text-[13px] font-semibold text-[#2B1300]">
                      Make It Memorable
                    </p>
                  </div>

                  <div className="rounded-xl border border-[#2B1300]/7 bg-white/35 px-2 py-3.5 transition duration-300 hover:bg-white/60">
                    <p className="text-[9px] font-medium uppercase tracking-[0.14em] text-[#2B1300]/40">
                      I Explore
                    </p>

                    <p className="mt-1 text-[13px] font-semibold text-[#2B1300]">
                      UI & UX
                    </p>
                  </div>

                </div>

                {/* Buttons */}
                <div className="mt-5 flex w-full gap-2">
                  <button className="group/btn relative flex-1 overflow-hidden rounded-full bg-[#2B1300] px-4 py-2.5 text-xs font-semibold text-[#fff9f0] transition hover:bg-[#FF7A1A]">
                    <span className="relative z-10">
                      Contact me
                    </span>

                    <span
                      aria-hidden
                      className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/25 to-transparent transition-transform duration-700 group-hover/btn:translate-x-full"
                    />
                  </button>

                  <button className="flex-1 rounded-full border border-[#2B1300]/10 bg-white/35 px-4 py-2.5 text-xs font-semibold text-[#2B1300] transition-all duration-300 hover:border-[#FF2D87]/30 hover:bg-white hover:text-[#FF2D87]">
                    Resume
                  </button>
                </div>

              </div>
            </div>
          </div>
        </aside>

        {/* =========================
            RIGHT — ABOUT CONTENT
        ========================== */}

        <div className="lg:col-span-7">

          {/* About me */}
          <p className="about-label mb-2 text-xs font-semibold uppercase tracking-[0.25em] text-[#FF7A1A]">
            About me
          </p>

          {/* Main title */}
          <h2 className="about-title max-w-3xl text-3xl font-bold leading-[1.08] tracking-tight text-[#2B1300] md:text-4xl lg:text-[44px]">
            I&apos;m{" "}
            <span className="text-[#FF2D87]">
              frontend developer
            </span>{" "}
            who turns ideas into interactive experiences.
          </h2>

          {/* Introduction */}
          <p className="about-description mt-5 max-w-2xl text-sm leading-6 text-[#2B1300]/65 md:text-base">
            I’ve always been drawn to technology because of the freedom it gives you to create. That’s what led me to frontend development — turning ideas into something you can actually see, use, and experience. I care about UI, but I believe good design goes beyond how things look; it’s also about how naturally they work. I’m especially interested in finding the right balance between visual design and UX, and I tend to explore different possibilities before settling on a direction.
          </p>

          {/* What I do + How I work */}
          <div className="mt-8 grid gap-8 md:grid-cols-2">

            {/* What I do */}
            <div className="about-column">
              <p className="mb-2 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#FF7A1A]">
                What I do
              </p>

              <h3 className="text-xl font-bold text-[#2B1300] md:text-2xl">
                Design meets code.
              </h3>

              <p className="mt-2 text-xs leading-6 text-[#2B1300]/60 md:text-sm">
                I turn concepts and designs into web interfaces that feel clear and considered. From structuring a page to bringing small details to life, I enjoy figuring out how an idea can work as a real, usable product.
              </p>
            </div>

            {/* How I work */}
            <div className="about-column">
              <p className="mb-2 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#FF7A1A]">
                How I work
              </p>

              <h3 className="text-xl font-bold text-[#2B1300] md:text-2xl">
                Simple. Interactive. Purposeful.
              </h3>

              <p className="mt-2 text-xs leading-6 text-[#2B1300]/60 md:text-sm">
                I pay close attention to the small decisions that shape an interface — spacing, typography, movement, hierarchy, and the way elements respond to the user. I like to question those details rather than simply accepting the first solution that works.
              </p>
            </div>
          </div>

          {/* What I care about */}
          <div className="about-column mt-7 max-w-3xl border-t border-[#2B1300]/10 pt-6">

            <p className="mb-2 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#FF7A1A]">
              What I care about
            </p>

            <h3 className="text-xl font-bold text-[#2B1300] md:text-2xl">
              Good UI should feel effortless.
            </h3>

            <p className="mt-2 text-xs leading-6 text-[#2B1300]/60 md:text-sm">
              I’m drawn to minimal, purposeful design where each element has its place. Color, typography, movement, and interaction should work together without competing for attention. For me, good design isn’t about making everything stand out — it’s about making the right things stand out.
            </p>
          </div>

        </div>
      </div>
    </section>
  );
}
