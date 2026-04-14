"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { useCart } from "../../context/CartContext";

export default function ProductPage() {
  const params = useParams();
  const productId = params.id;

  const [product, setProduct] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [selectedImage, setSelectedImage] = useState(0);

  const { addToCart } = useCart();

  useEffect(() => {
    const fetchProduct = async () => {
      const res = await fetch(`https://dummyjson.com/products/${productId}`);
      const data = await res.json();
      setProduct(data);
    };

    if (productId) fetchProduct();
  }, [productId]);

  if (!product) {
    return (
      <div className="min-h-screen flex items-center justify-center text-gray-500">
        Loading product...
      </div>
    );
  }

  return (
    <div className="bg-white">
      <div className="pt-6">

        <nav aria-label="Breadcrumb">
          <ol className="mx-auto flex max-w-7xl items-center space-x-2 px-4 sm:px-6 lg:px-8 text-sm">
            <li className="text-gray-500">Home</li>
            <li className="text-gray-300">/</li>
            <li className="text-gray-500">{product.category}</li>
            <li className="text-gray-300">/</li>
            <li className="font-medium text-gray-900">{product.title}</li>
          </ol>
        </nav>

        <div className="mx-auto mt-6 max-w-7xl px-4 lg:grid lg:grid-cols-3 lg:gap-8">

          <img
            src={product.images?.[selectedImage] || product.thumbnail}
            alt={product.title}
            className="lg:col-span-2 w-full h-[500px] object-contain rounded-lg bg-gray-100"
          />
          <div className="flex lg:flex-col gap-4 mt-4 lg:mt-0">
            {(product.images || [product.thumbnail]).map((img, i) => (
              <img
                key={i}
                src={img}
                onClick={() => setSelectedImage(i)}
                className={`w-24 h-24 object-cover rounded-md cursor-pointer border ${
                  selectedImage === i
                    ? "border-indigo-600"
                    : "border-gray-200"
                }`}
              />
            ))}
          </div>
        </div>

        <div className="mx-auto max-w-7xl px-4 lg:grid lg:grid-cols-3 lg:gap-x-12 mt-10">

          <div className="lg:col-span-2">
            <h1 className="text-3xl font-bold text-gray-900">
              {product.title}
            </h1>

            <p className="mt-4 text-gray-600">{product.description}</p>

            <div className="mt-6 text-sm text-gray-500">
              Category: <span className="text-gray-900">{product.category}</span>
            </div>

          </div>

          <div className="mt-10 lg:mt-0 bg-gray-50 p-6 rounded-lg">

            <p className="text-4xl font-bold text-gray-900">
              ₹ {product.price}
            </p>
            <button
              onClick={() =>
                addToCart({ ...product, quantity })
              }
              disabled={product.stock === 0}
              className="mt-6 w-full bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-3 rounded-lg disabled:bg-gray-400"
            >
              {product.stock > 0 ? "Add to Cart" : "Out of Stock"}
            </button>

            <Link
              href="/"
              className="block mt-3 text-center bg-gray-200 hover:bg-gray-300 py-2 rounded-lg"
            >
              Continue Shopping
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}