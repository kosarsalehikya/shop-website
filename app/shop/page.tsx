import { Suspense } from "react";
import ShopPage from "@/components/pages/ShopPage";

export const metadata = {
  title: "Shop",
};

export default function Page() {
  return (
    <Suspense
      fallback={
        <main className="font-instrument min-h-screen bg-[#E7E5DE] px-5 py-20 text-[#1B1C19]">
          Loading shop...
        </main>
      }
    >
      <ShopPage />
    </Suspense>
  );
}