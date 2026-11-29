
import Image from "next/image";

type Product = {
  id: number;
  title: string;
  description: string;
  price: number;
  discountPercentage: number;
  rating: number;
  stock: number;
  brand: string;
  category: string;
  thumbnail: string;
  images: string[];
  warrantyInformation: string;
  shippingInformation: string;
  returnPolicy: string;
  minimumOrderQuantity: number;
};

const categories = [
  "furniture",
  "home-decoration",
  "kitchen-accessories",
];

export async function generateStaticParams() {
  const responses = await Promise.all(
    categories.map((category) =>
      fetch(
        `https://dummyjson.com/products/category/${category}`
      ).then((res) => res.json())
    )
  );

  const products = responses.flatMap(
    (response) => response.products
  );

  return products.map((product: Product) => ({
    id: product.id.toString(),
  }));
}

async function getProduct(id: string): Promise<Product | null> {
  try {
    const response = await fetch(
      `https://dummyjson.com/products/${id}`
    );

    if (!response.ok) {
      return null;
    }

    return response.json();
  } catch {
    return null;
  }
}

export default async function ProductPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  const product = await getProduct(id);

  if (!product) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-[#fff9f0] px-6">
        <div className="text-center">
          <h1 className="text-3xl font-bold text-[#2B1300]">
            Product not found
          </h1>

          <p className="mt-3 text-[#2B1300]/60">
            We couldn't find this product.
          </p>
        </div>
      </main>
    );
  }

  const discountedPrice =
    product.price -
    (product.price * product.discountPercentage) / 100;

  return (
    <main className="min-h-screen bg-[#fff9f0] px-6 py-10 md:px-10 lg:px-16">
      <div className="mx-auto max-w-7xl">

        <div className="grid gap-10 lg:grid-cols-2">

          {/* Images */}
          <div>
            <div className="relative aspect-square overflow-hidden rounded-[28px] border border-[#2B1300]/8 bg-[#fff3e2]">
              <Image
                src={product.thumbnail}
                alt={product.title}
                fill
                priority
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </div>

            {/* Other Images */}
            <div className="mt-4 grid grid-cols-4 gap-3">
              {product.images.slice(0, 4).map((image, index) => (
                <div
                  key={index}
                  className="relative aspect-square overflow-hidden rounded-2xl border border-[#2B1300]/8 bg-white"
                >
                  <Image
                    src={image}
                    alt={`${product.title} ${index + 1}`}
                    fill
                    className="object-cover"
                    sizes="120px"
                  />
                </div>
              ))}
            </div>
          </div>

          {/* Product Information */}
          <div className="flex flex-col justify-center">

            {/* Category */}
            <p className="mb-3 text-sm font-medium uppercase tracking-[0.2em] text-[#ff7a1a]">
              {product.category.replace("-", " ")}
            </p>

            {/* Title */}
            <h1 className="text-4xl font-bold leading-tight text-[#2B1300] md:text-5xl">
              {product.title}
            </h1>

            {/* Rating */}
            <div className="mt-5 flex items-center gap-2 text-[#2B1300]/65">
              <span>★</span>

              <span>
                {product.rating.toFixed(1)}
              </span>

              <span>·</span>

              <span>
                {product.stock} in stock
              </span>
            </div>

            {/* Price */}
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <span className="text-3xl font-bold text-[#2B1300]">
                ${discountedPrice.toFixed(2)}
              </span>

              <span className="text-lg text-[#2B1300]/40 line-through">
                ${product.price.toFixed(2)}
              </span>

              <span className="rounded-full bg-[#FF2D87] px-3 py-1 text-xs font-semibold text-white">
                -{product.discountPercentage.toFixed(0)}%
              </span>
            </div>

            {/* Description */}
            <p className="mt-7 max-w-xl text-base leading-7 text-[#2B1300]/65">
              {product.description}
            </p>

            {/* Add To Cart */}
            <button
              type="button"
              className="mt-8 flex w-full items-center justify-center gap-2 rounded-full bg-[#2B1300] px-6 py-4 text-sm font-semibold text-white transition hover:bg-[#ff7a1a]"
            >
              Add to Cart
            </button>

            {/* Product Details */}
            <div className="mt-8 border-t border-[#2B1300]/10 pt-6">
              <div className="grid grid-cols-2 gap-x-6 gap-y-5 text-sm">

                <div>
                  <p className="text-[#2B1300]/40">
                    Brand
                  </p>

                  <p className="mt-1 font-medium text-[#2B1300]">
                    {product.brand || "—"}
                  </p>
                </div>

                <div>
                  <p className="text-[#2B1300]/40">
                    Minimum order
                  </p>

                  <p className="mt-1 font-medium text-[#2B1300]">
                    {product.minimumOrderQuantity}
                  </p>
                </div>

                <div>
                  <p className="text-[#2B1300]/40">
                    Shipping
                  </p>

                  <p className="mt-1 font-medium text-[#2B1300]">
                    {product.shippingInformation}
                  </p>
                </div>

                <div>
                  <p className="text-[#2B1300]/40">
                    Warranty
                  </p>

                  <p className="mt-1 font-medium text-[#2B1300]">
                    {product.warrantyInformation}
                  </p>
                </div>

                <div>
                  <p className="text-[#2B1300]/40">
                    Returns
                  </p>

                  <p className="mt-1 font-medium text-[#2B1300]">
                    {product.returnPolicy}
                  </p>
                </div>

                <div>
                  <p className="text-[#2B1300]/40">
                    Category
                  </p>

                  <p className="mt-1 font-medium capitalize text-[#2B1300]">
                    {product.category.replace("-", " ")}
                  </p>
                </div>

              </div>
            </div>

          </div>
        </div>
      </div>
    </main>
  );
}

