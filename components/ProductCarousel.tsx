"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Product } from "@/types";

export default function ProductCarousel({
  products,
  lang,
  dict,
}: {
  products: Product[];
  lang: string;
  dict: any;
}) {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % products.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [products.length]);

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % products.length);
  };

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev - 1 + products.length) % products.length);
  };

  if (products.length === 0) return null;

  return (
    <div className="relative w-full h-[500px] bg-gray-900 text-white overflow-hidden group">
      {/* Slides */}
      <div
        className="absolute inset-0 flex transition-transform duration-500 ease-out"
        style={{
          transform: `translateX(${lang === 'he' ? '' : '-'}${currentIndex * 100}%)`,
          flexDirection: lang === 'he' ? 'row-reverse' : 'row'
        }}
      >
        {products.map((product, index) => (
          <div
            key={product.id}
            className="w-full h-full flex-shrink-0 flex flex-col md:flex-row items-center justify-center p-8 md:p-16 gap-8"
            style={{ direction: lang === 'he' ? 'rtl' : 'ltr' }}
          >
            <div className="flex-1 space-y-4 max-w-xl z-10">
              <span className="inline-block px-3 py-1 bg-blue-600 text-sm font-semibold rounded-full">
                {lang === "he" ? product.category.nameHe : product.category.nameEn}
              </span>
              <h2 className="text-4xl md:text-6xl font-bold leading-tight">
                {lang === "he" ? product.nameHe : product.nameEn}
              </h2>
              <p className="text-lg text-gray-300 line-clamp-3">
                {lang === "he" ? product.descriptionHe : product.descriptionEn}
              </p>
              <div className="pt-4">
                <Link
                  href={`/${lang}/products/${product.id}`}
                  className="inline-block bg-white text-gray-900 px-8 py-3 rounded-full font-bold hover:bg-gray-100 transition transform hover:scale-105"
                >
                  {dict.addToCart} - ${product.price}
                </Link>
              </div>
            </div>
            <div className="flex-1 relative h-64 md:h-full w-full max-w-xl flex items-center justify-center">
              <div className="relative w-full h-full max-h-[400px] rounded-2xl overflow-hidden shadow-2xl border-4 border-white/10">
                <img
                  src={product.imageUrl}
                  alt={lang === "he" ? product.nameHe : product.nameEn}
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Navigation Buttons */}
      <button
        onClick={lang === 'he' ? nextSlide : prevSlide}
        className={`absolute top-1/2 -translate-y-1/2 bg-black/30 hover:bg-black/50 text-white p-3 rounded-full backdrop-blur-sm transition opacity-0 group-hover:opacity-100 ${
          lang === 'he' ? 'right-4' : 'left-4'
        }`}
      >
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-6 h-6">
          <path strokeLinecap="round" strokeLinejoin="round" d={lang === 'he' ? "M8.25 4.5l7.5 7.5-7.5 7.5" : "M15.75 19.5L8.25 12l7.5-7.5"} />
        </svg>
      </button>
      <button
        onClick={lang === 'he' ? prevSlide : nextSlide}
        className={`absolute top-1/2 -translate-y-1/2 bg-black/30 hover:bg-black/50 text-white p-3 rounded-full backdrop-blur-sm transition opacity-0 group-hover:opacity-100 ${
          lang === 'he' ? 'left-4' : 'right-4'
        }`}
      >
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-6 h-6">
          <path strokeLinecap="round" strokeLinejoin="round" d={lang === 'he' ? "M15.75 19.5L8.25 12l7.5-7.5" : "M8.25 4.5l7.5 7.5-7.5 7.5"} />
        </svg>
      </button>

      {/* Indicators */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex space-x-2 rtl:space-x-reverse">
        {products.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentIndex(index)}
            className={`w-3 h-3 rounded-full transition-all ${
              index === currentIndex ? "bg-white w-8" : "bg-white/50 hover:bg-white/80"
            }`}
          />
        ))}
      </div>
    </div>
  );
}
