"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Category } from "@/types";

export default function CategoryFilter({
  categories,
  lang,
  dict,
}: {
  categories: Category[];
  lang: string;
  dict: any;
}) {
  const searchParams = useSearchParams();
  const currentCategory = searchParams.get("categoryId");

  return (
    <div className="mb-8 overflow-x-auto pb-4">
      <div className="flex space-x-4 rtl:space-x-reverse min-w-max">
        <Link
          href={`/${lang}`}
          className={`px-4 py-2 rounded-full border transition-colors ${
            !currentCategory
              ? "bg-blue-600 text-white border-blue-600"
              : "bg-white text-gray-700 border-gray-300 hover:border-blue-600 hover:text-blue-600"
          }`}
        >
          {dict.allProducts || "All Products"}
        </Link>
        {categories.map((category) => (
          <Link
            key={category.id}
            href={`/${lang}?categoryId=${category.id}`}
            className={`px-4 py-2 rounded-full border transition-colors ${
              currentCategory === String(category.id)
                ? "bg-blue-600 text-white border-blue-600"
                : "bg-white text-gray-700 border-gray-300 hover:border-blue-600 hover:text-blue-600"
            }`}
          >
            {lang === "he" ? category.nameHe : category.nameEn}
          </Link>
        ))}
      </div>
    </div>
  );
}
