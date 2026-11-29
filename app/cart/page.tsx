
"use client";

import Image from "next/image";
import Link from "next/link";
import { useCart } from "@/app/context/CartContext";

const PAPER = "#E7E5DE";
const INK = "#1B1C19";
const MUTED = "#77786F";
const ACCENT = "#70533D";
const BORDER = "rgba(27, 28, 25, 0.15)";

export default function CartPage() {
  const {
    cart,
    cartCount,
    totalPrice,
    removeFromCart,
    updateQuantity,
    clearCart,
  } = useCart();

  const shipping = totalPrice > 0 ? 10 : 0;
  const finalPrice = totalPrice + shipping;

  return (
    <main
      className="min-h-screen px-5 py-12 text-(--ink) md:px-10 md:py-16"
      style={{
        background: PAPER,
        color: INK,
        "--ink": INK,
        "--muted": MUTED,
        "--accent": ACCENT,
      } as React.CSSProperties}
    >
      <div className="mx-auto max-w-[1400px]">

        {/* Header */}
        <header className="mb-12 border-b pb-8 md:mb-16 md:pb-10" style={{ borderColor: BORDER }}>
          <div className="flex flex-wrap items-end justify-between gap-8">
            <div>
              <p className="mb-5 text-xs font-medium uppercase tracking-[0.22em] text-(--muted)">
                Your selection
              </p>

              <h1 className="text-5xl font-semibold tracking-[-0.06em] md:text-7xl">
                Shopping bag<span style={{ color: ACCENT }}>.</span>
              </h1>

              <p className="mt-5 text-sm text-(--muted)">
                {cartCount} {cartCount === 1 ? "item" : "items"} in your bag
              </p>
            </div>

            <Link
              href="/shop"
              className="border-b pb-2 text-sm font-medium transition-colors hover:text-(--accent)"
              style={{ borderColor: ACCENT }}
            >
              Continue shopping ↗
            </Link>
          </div>
        </header>

        {/* Empty Cart */}
        {cart.length === 0 ? (
          <section className="mx-auto max-w-2xl py-20 text-center md:py-28">
            <p className="text-xs uppercase tracking-[0.2em] text-(--muted)">
              Nothing here yet
            </p>

            <h2 className="mt-6 text-4xl font-medium tracking-[-0.05em] md:text-5xl">
              Your bag is empty.
            </h2>

            <p className="mx-auto mt-5 max-w-sm text-sm leading-7 text-(--muted)">
              Discover thoughtful pieces and beautiful objects for your home.
            </p>

            <Link
              href="/shop"
              className="mt-9 inline-flex items-center gap-4 bg-(--accent) px-8 py-4 text-sm font-medium text-white transition-colors hover:bg-(--ink)"
            >
              Explore collection <span>↗</span>
            </Link>
          </section>
        ) : (
          <div className="grid items-start gap-12 lg:grid-cols-[1fr_360px] xl:gap-20">

            {/* Products */}
            <section>
              <div className="mb-6 flex items-center justify-between">
                <h2 className="text-sm font-medium uppercase tracking-[0.15em]">
                  Your items
                </h2>

                <span className="text-xs text-(--muted)">
                  {cartCount} items
                </span>
              </div>

              <div className="border-t" style={{ borderColor: BORDER }}>
                {cart.map((item, index) => (
                  <article
                    key={item.id}
                    className="grid grid-cols-[110px_1fr] gap-5 border-b py-7 sm:grid-cols-[150px_1fr] sm:gap-8 md:py-9"
                    style={{ borderColor: BORDER }}
                  >
                    {/* Image */}
                    <div className="relative aspect-square overflow-hidden bg-white/50">
                      <Image
                        src={item.thumbnail}
                        alt={item.title}
                        fill
                        unoptimized
                        sizes="(max-width: 640px) 110px, 150px"
                        className="object-contain p-3 transition-transform duration-500 hover:scale-105 sm:p-5"
                      />
                    </div>

                    {/* Information */}
                    <div className="flex min-w-0 flex-col justify-between gap-5">
                      <div className="flex items-start justify-between gap-4">
                        <div className="min-w-0">
                          <p className="mb-2 text-[10px] uppercase tracking-[0.18em] text-(--muted)">
                            Item {String(index + 1).padStart(2, "0")}
                          </p>

                          <h3 className="text-base font-medium leading-snug tracking-[-0.02em] sm:text-lg">
                            {item.title}
                          </h3>

                          <p className="mt-2 text-sm text-(--muted)">
                            ${item.price.toFixed(2)} / item
                          </p>
                        </div>

                        <button
                          type="button"
                          onClick={() => removeFromCart(item.id)}
                          aria-label={`Remove ${item.title}`}
                          className="shrink-0 text-xs text-(--muted) transition-colors hover:text-(--accent)"
                        >
                          Remove <span className="ml-1">×</span>
                        </button>
                      </div>

                      <div className="flex flex-wrap items-end justify-between gap-4">
                        {/* Quantity */}
                        <div className="flex h-10 items-center border" style={{ borderColor: BORDER }}>
                          <button
                            type="button"
                            onClick={() =>
                              updateQuantity(item.id, item.quantity - 1)
                            }
                            disabled={item.quantity <= 1}
                            aria-label="Decrease quantity"
                            className="h-full w-10 text-lg transition-colors hover:bg-black/5 disabled:opacity-30"
                          >
                            −
                          </button>

                          <span className="min-w-9 text-center text-sm tabular-nums">
                            {item.quantity}
                          </span>

                          <button
                            type="button"
                            onClick={() =>
                              updateQuantity(item.id, item.quantity + 1)
                            }
                            disabled={item.quantity >= item.stock}
                            aria-label="Increase quantity"
                            className="h-full w-10 text-lg transition-colors hover:bg-black/5 disabled:opacity-30"
                          >
                            +
                          </button>
                        </div>

                        <p className="text-lg font-medium tabular-nums">
                          ${(item.price * item.quantity).toFixed(2)}
                        </p>
                      </div>
                    </div>
                  </article>
                ))}
              </div>

              <button
                type="button"
                onClick={clearCart}
                className="mt-6 text-xs text-(--muted) underline underline-offset-4 transition-colors hover:text-(--accent)"
              >
                Remove all items
              </button>
            </section>

            {/* Order Summary */}
            <aside className="lg:sticky lg:top-28">
              <div className="border p-6 sm:p-8" style={{ borderColor: BORDER }}>
                <p className="text-xs uppercase tracking-[0.18em] text-(--muted)">
                  Your order
                </p>

                <h2 className="mt-3 text-2xl font-medium tracking-[-0.04em]">
                  Order summary
                </h2>

                <div className="mt-9 space-y-5 border-b pb-7 text-sm" style={{ borderColor: BORDER }}>
                  <div className="flex justify-between gap-4">
                    <span className="text-(--muted)">
                      Subtotal ({cartCount} items)
                    </span>

                    <span className="font-medium tabular-nums">
                      ${totalPrice.toFixed(2)}
                    </span>
                  </div>

                  <div className="flex justify-between gap-4">
                    <span className="text-(--muted)">Shipping</span>

                    <span className="font-medium tabular-nums">
                      ${shipping.toFixed(2)}
                    </span>
                  </div>
                </div>

                <div className="flex items-center justify-between gap-4 py-7">
                  <span className="font-medium">Total</span>

                  <span className="text-2xl font-semibold tracking-[-0.04em] tabular-nums">
                    ${finalPrice.toFixed(2)}
                  </span>
                </div>

                <button
                  type="button"
                  disabled={cart.length === 0}
                  className="w-full bg-(--accent) px-6 py-5 text-sm font-medium text-white transition-colors duration-300 hover:bg-(--ink) disabled:opacity-50"
                >
                  Proceed to checkout <span className="ml-2">↗</span>
                </button>

                <p className="mt-5 text-center text-[11px] leading-5 text-(--muted)">
                  Shipping is currently a demo fee.
                </p>
              </div>

              <div className="mt-6 flex items-center gap-3 text-xs text-(--muted)">
                <span className="text-lg">✳</span>
                <p>Thoughtfully selected for everyday living.</p>
              </div>
            </aside>
          </div>
        )}
      </div>
    </main>
  );
}
