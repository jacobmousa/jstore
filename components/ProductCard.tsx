"use client";

import Link from 'next/link';
import { Product } from '@/types';
import { useCart } from '@/context/CartContext';

export default function ProductCard({ product, lang, dict }: { product: Product, lang: string, dict: any }) {
  const { addToCart } = useCart();

  return (
    <div className="bg-white rounded-xl shadow-sm hover:shadow-md transition-shadow duration-300 overflow-hidden border border-gray-100 flex flex-col h-full group">
      <Link href={`/${lang}/products/${product.id}`} className="relative h-48 w-full bg-gray-100 block overflow-hidden">
        <img
          src={product.imageUrl}
          alt={lang === 'he' ? product.nameHe : product.nameEn}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
        />
      </Link>
      <div className="p-4 flex flex-col flex-grow">
        <div className="text-xs text-blue-600 font-semibold mb-1 uppercase tracking-wide">
          {lang === 'he' ? product.category.nameHe : product.category.nameEn}
        </div>
        <Link href={`/${lang}/products/${product.id}`}>
          <h3 className="text-lg font-bold text-gray-900 mb-2 line-clamp-1 hover:text-blue-600 transition-colors">
            {lang === 'he' ? product.nameHe : product.nameEn}
          </h3>
        </Link>
        <p className="text-gray-500 text-sm mb-4 line-clamp-2 flex-grow">
          {lang === 'he' ? product.descriptionHe : product.descriptionEn}
        </p>
        <div className="flex items-center justify-between mt-auto pt-4 border-t border-gray-50">
          <span className="text-xl font-bold text-gray-900">${product.price}</span>
          <button 
            onClick={() => addToCart(product)}
            className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors duration-200 flex items-center gap-2"
          >
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="w-4 h-4">
              <path d="M10.75 4.75a.75.75 0 00-1.5 0v4.5h-4.5a.75.75 0 000 1.5h4.5v4.5a.75.75 0 001.5 0v-4.5h4.5a.75.75 0 000-1.5h-4.5v-4.5z" />
            </svg>
            {dict.addToCart}
          </button>
        </div>
      </div>
    </div>
  );
}
