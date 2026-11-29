
import ShopPage from "@/components/pages/ShopPage";

type PageProps = {
  searchParams: Promise<{
    category?: string;
  }>;
};

export default function Page({ searchParams }: PageProps) {
  return <ShopPage searchParams={searchParams} />;
}
