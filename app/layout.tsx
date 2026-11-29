import type { Metadata } from "next";
import "./globals.css";
import Header from "@/components/header";
import { CartProvider } from "@/app/context/CartContext";
import Footer from "@/components/Footer"

export const metadata: Metadata = {
  title: "Armania | Furniture Store",
  description: "Discover beautiful furniture and home accessories.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="bg-[#E7E5DE]">
        <CartProvider>
          <Header />
          {children}
          <Footer />
        </CartProvider>
      </body>
    </html>
  );
}
