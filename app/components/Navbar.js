'use client';

import Link from "next/link";
import { useCart } from "../context/CartContext";

export default function Navbar() {
  const { cart } = useCart();

  return (
    <nav className="flex justify-between items-center px-6 py-4 bg-gray-100 shadow-sm">
      
      <Link href="/" className="font-semibold text-lg hover:text-blue-600">
        Home
      </Link>

      <Link
        href="/Cart_Page"
        className="font-semibold text-lg hover:text-blue-600"
      >
        Cart
        <span className="font-semibold text-lg hover:text-blue-600">
          ({cart.length})
        </span>
      </Link>

    </nav>
  );
}