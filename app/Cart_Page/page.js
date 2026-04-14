'use client';

import { useCart } from "../context/CartContext";

export default function CartPage() {
  const { cart, removeFromCart, decreaseQty, addToCart } = useCart();

  const subtotal = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );
 
  const total = subtotal;

  return (
    <div className="bg-white min-h-screen">
      <div className="mx-auto max-w-7xl px-4 py-10 lg:px-8">

        <div className="mb-8">
          <h1 className="mt-4 text-3xl font-bold text-gray-900">
            Shopping Cart
          </h1>
        </div>

        <div className="lg:grid lg:grid-cols-12 lg:gap-x-12">

          <section className="lg:col-span-7">
            <ul role="list" className="divide-y divide-gray-200 border-t border-gray-200">

              {cart.length === 0 ? (
                <p className="py-10 text-gray-500">Your cart is empty</p>
              ) : (
                cart.map((item) => (
                  <li key={item.id} className="flex py-6">

                    {/* Image */}
                    <div className="h-24 w-24 flex-shrink-0 overflow-hidden rounded-md border border-gray-200">
                      <img
                        src={item.thumbnail}
                        alt={item.title}
                        className="h-full w-full object-cover"
                      />
                    </div>

                    {/* Info */}
                    <div className="ml-4 flex flex-1 flex-col">

                      <div className="flex justify-between text-base font-medium text-gray-900">
                        <h3>{item.title}</h3>
                        <p className="ml-4">₹ {item.price}</p>
                      </div>

                      <p className="mt-1 text-sm text-gray-500">
                        Quantity: {item.quantity}
                      </p>

                      <div className="mt-4 flex items-center gap-3">

                        {/* Quantity Controls */}
                        <button
                          onClick={() => decreaseQty(item.id)}
                          className="px-2 py-1 border rounded"
                        >
                          -
                        </button>

                        <span>{item.quantity}</span>

                        <button
                          onClick={() => addToCart(item)}
                          className="px-2 py-1 border rounded"
                        >
                          +
                        </button>

                        {/* Remove */}
                        <button
                          onClick={() => removeFromCart(item.id)}
                          className="ml-auto text-sm text-red-600 hover:text-red-800"
                        >
                          Remove
                        </button>
                      </div>
                    </div>

                  </li>
                ))
              )}

            </ul>
          </section>

          <section className="mt-10 lg:mt-0 lg:col-span-5">
            <div className="rounded-lg bg-gray-50 px-6 py-6">

              <h2 className="text-lg font-medium text-gray-900">
                Order summary
              </h2>

              <div className="mt-6 space-y-4">

                <div className="flex justify-between text-sm">
                  <p>Subtotal</p>
                  <p>₹ {subtotal.toFixed(2)}</p>
                </div>

                <div className="border-t pt-4 flex justify-between font-semibold">
                  <p>Order total</p>
                  <p>₹ {total.toFixed(2)}</p>
                </div>

              </div>

              <button className="mt-6 w-full rounded-md bg-indigo-600 px-4 py-3 text-white font-medium hover:bg-indigo-700">
                Checkout
              </button>

            </div>
          </section>

        </div>
      </div>
    </div>
  );
}