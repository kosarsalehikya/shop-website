
import Link from "next/link";
import { Archivo, Instrument_Sans } from "next/font/google";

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

/* Navigation */

const navigation = [
  { label: "Home", href: "/" },
  { label: "Shop", href: "/shop" },
  
  { label: "Contact", href: "/contact" },
];

const socialLinks = [
  { label: "Instagram", href: "https://instagram.com" },
  { label: "Pinterest", href: "https://pinterest.com" },
];

/* Footer */

export default function Footer() {
  return (
    <footer className={`${body.className} bg-[#E7E5DE] px-5 pt-16 text-[#1B1C19] md:px-10 md:pt-24`}>
      <div className="mx-auto max-w-350">

        {/* Top Section */}

        <div className="grid grid-cols-1 gap-12 border-b border-[#1B1C19]/20 pb-16 md:grid-cols-12 md:gap-8">

          {/* Brand */}

          <div className="md:col-span-6">
            <Link href="/" className={`${display.className} text-3xl font-semibold uppercase tracking-tight`}>
              Noma.
            </Link>

            <p className="mt-5 max-w-[32ch] text-sm leading-7 text-[#666A5F]">
              Thoughtfully designed furniture and everyday objects
              that bring warmth, simplicity and character to your space.
            </p>
          </div>

          {/* Navigation */}

          <div className="md:col-span-3">
            <p className="mb-6 text-xs uppercase tracking-[0.18em] text-[#666A5F]">
              Explore
            </p>

            <nav aria-label="Footer navigation" className="flex flex-col items-start gap-4">
              {navigation.map((item) => (
                <Link
                  key={item.label}
                  href={item.href}
                  className="text-sm transition-colors duration-300 hover:text-[#70533D]"
                >
                  {item.label}
                </Link>
              ))}
            </nav>
          </div>

          {/* Social */}

          <div className="md:col-span-3">
            <p className="mb-6 text-xs uppercase tracking-[0.18em] text-[#666A5F]">
              Follow Us
            </p>

            <div className="flex flex-col items-start gap-4">
              {socialLinks.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm transition-colors duration-300 hover:text-[#70533D]"
                >
                  {item.label}
                </a>
              ))}
            </div>
          </div>
        </div>

        

       

        {/* Bottom Section */}

        <div className="flex flex-col gap-4 border-t border-[#1B1C19]/20 py-6 text-xs text-[#666A5F] sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} Noma. All rights reserved.
          </p>

          <p>
            Designed for modern living.
          </p>

          <Link
            href="#top"
            className="transition-colors hover:text-[#70533D]"
          >
            Back to top ↑
          </Link>
        </div>

      </div>
    </footer>
  );
}
