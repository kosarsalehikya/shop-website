
import ProductDetails from "@/components/pages/ProductDetails";
import { notFound } from "next/navigation";

type ProductPageProps = {
  params: Promise<{
    category: string;
    id: string;
  }>;
};

export async function generateStaticParams() {
  const response = await fetch(
    "https://dummyjson.com/products?limit=0"
  );

  if (!response.ok) {
    throw new Error("Failed to fetch products");
  }

  const data = await response.json();

  return data.products.map(
    (product: { id: number; category: string }) => ({
      category: product.category,
      id: String(product.id),
    })
  );
}

export default async function ProductPage({
  params,
}: ProductPageProps) {
  const { category, id } = await params;

  const response = await fetch(
    `https://dummyjson.com/products/${id}`
  );

  if (!response.ok) {
    notFound();
  }

  const product = await response.json();

  if (product.category !== category) {
    notFound();
  }

  return (
    <main className="min-h-[calc(100svh-72px)] bg-[#E7E5DE] px-4 py-8 text-[#1B1C19] md:px-8 md:py-10">
      <div className="mx-auto max-w-[1500px]">
        <ProductDetails productId={id} />
      </div>
    </main>
  );
}
