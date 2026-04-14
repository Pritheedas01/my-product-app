"use client";

import { useRouter } from "next/navigation";

export default function ProductCard({ title, image, price, productId }) {
  const router = useRouter();

  const handleClick = () => {
    router.push(`/Product_Page/${productId}`);
  };

  return (
    <div onClick={handleClick} className="group cursor-pointer">
      
      {/* Image */}
      <div className="aspect-square w-full overflow-hidden rounded-lg bg-gray-200 xl:aspect-[7/8]">
        <img
          src={image}
          alt={title}
          className="h-full w-full object-cover object-center group-hover:opacity-75 transition"
        />
      </div>

      {/* Content */}
      <h3 className="mt-4 text-sm text-gray-700">
        {title}
      </h3>

      <p className="mt-1 text-lg font-medium text-gray-900">
        ₹ {price}
      </p>
    </div>
  );
}