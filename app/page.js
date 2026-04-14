import Link from "next/link";
import ProductCard from "./components/ProductCard";

export default async function Home() {
  const res = await fetch("https://dummyjson.com/products");
  const data = await res.json();

  return (
    <div className="bg-white">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">        
        <h1 className="text-2xl font-bold mb-8">
          Products
        </h1>

        <div className="grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 xl:gap-x-8">
          {data.products.map((item) => (
            <ProductCard
              key={item.id}
              title={item.title}
              image={item.images[0]}
              price={item.price}
              productId={item.id}
            />
          ))}
        </div>
      </div>
    </div>
  );
}