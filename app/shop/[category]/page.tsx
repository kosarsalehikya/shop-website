import CategoryProducts from "@/components/pages/CategoryProducts";
import { notFound } from "next/navigation";

const categories = [
  "furniture",
  "home-decoration",
  "kitchen-accessories",
  "lighting",
  "bedding-textiles",
  "wall-art",
  "plants-planters",
  "storage-organization",
];

export function generateStaticParams() {
  return categories.map((category) => ({
    category,
  }));
}

type CategoryPageProps = {
  params: Promise<{
    category: string;
  }>;
};

export default async function CategoryPage({ params }: CategoryPageProps) {
  const { category } = await params;

  if (!categories.includes(category)) {
    notFound();
  }

  return (
    <main className="min-h-[calc(100svh-72px)] bg-[#E7E5DE] px-4 py-8 text-[#1B1C19] md:px-8 md:py-10">
      <div className="mx-auto max-w-[1500px]">
        <CategoryProducts category={category} />
      </div>
    </main>
  );
}
