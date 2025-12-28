"use client";

import { useCart } from "@/context/CartContext";
import Link from "next/link";

export default function CartPage({ params, dict }: { params: { lang: string }, dict: any }) {
  const { items, removeFromCart, cartTotal, clearCart } = useCart();
  const { lang } = params;

  if (items.length === 0) {
    return (
      <div className="container mx-auto px-4 py-12 text-center">
        <h1 className="text-3xl font-bold mb-4">{dict.yourCart}</h1>
        <p className="text-gray-600 mb-8">{dict.emptyCart}</p>
        <Link
          href={`/${lang}`}
          className="bg-blue-600 text-white px-6 py-2 rounded hover:bg-blue-700 transition"
        >
          {dict.backToProducts}
        </Link>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-12">
      <h1 className="text-3xl font-bold mb-8">{dict.yourCart}</h1>
      
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2">
          <div className="bg-white rounded-lg shadow overflow-hidden">
            <ul className="divide-y divide-gray-200">
              {items.map((item) => (
                <li key={item.id} className="p-6 flex items-center">
                  <div className="h-24 w-24 flex-shrink-0 overflow-hidden rounded-md border border-gray-200">
                    <img
                      src={item.imageUrl}
                      alt={lang === "he" ? item.nameHe : item.nameEn}
                      className="h-full w-full object-cover object-center"
                    />
                  </div>

                  <div className="ml-4 flex flex-1 flex-col rtl:mr-4 rtl:ml-0">
                    <div>
                      <div className="flex justify-between text-base font-medium text-gray-900">
                        <h3>
                          <Link href={`/${lang}/products/${item.id}`}>
                            {lang === "he" ? item.nameHe : item.nameEn}
                          </Link>
                        </h3>
                        <p className="ml-4 rtl:mr-4 rtl:ml-0">${item.price * item.quantity}</p>
                      </div>
                      <p className="mt-1 text-sm text-gray-500">
                        {lang === "he" ? item.category.nameHe : item.category.nameEn}
                      </p>
                    </div>
                    <div className="flex flex-1 items-end justify-between text-sm">
                      <p className="text-gray-500">{dict.quantity} {item.quantity}</p>

                      <button
                        type="button"
                        onClick={() => removeFromCart(item.id)}
                        className="font-medium text-red-600 hover:text-red-500"
                      >
                        {dict.remove}
                      </button>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="lg:col-span-1">
          <div className="bg-white rounded-lg shadow p-6">
            <h2 className="text-lg font-medium text-gray-900 mb-4">{dict.total}</h2>
            <div className="flex justify-between text-base font-medium text-gray-900 mb-4">
              <p>{dict.total}</p>
              <p>${cartTotal}</p>
            </div>
            <p className="mt-0.5 text-sm text-gray-500 mb-6">
              Shipping and taxes calculated at checkout.
            </p>
            <Link
              href={`/${lang}/checkout`}
              className="w-full bg-blue-600 text-white px-6 py-3 rounded-md font-medium hover:bg-blue-700 transition shadow-sm block text-center"
            >
              {dict.checkout}
            </Link>
            <div className="mt-6 flex justify-center text-center text-sm text-gray-500">
              <p>
                or{' '}
                <Link href={`/${lang}`} className="font-medium text-blue-600 hover:text-blue-500">
                  {dict.backToProducts}
                  <span aria-hidden="true"> &rarr;</span>
                </Link>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
