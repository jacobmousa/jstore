import { getDictionary } from "@/lib/get-dictionary";
import axios from "axios";
import Link from "next/link";
import { Product } from "@/types";
import { notFound } from "next/navigation";
import AddToCartButton from "@/components/AddToCartButton";
import ProductGallery from "@/components/ProductGallery";

async function getProduct(id: string) {
  try {
    const res = await axios.get(`http://localhost:5090/api/products/${id}`);
    return res.data as Product;
  } catch (error) {
    console.error("Failed to fetch product", error);
    return null;
  }
}

export default async function ProductPage({
  params,
}: {
  params: Promise<{ lang: string; id: string }>;
}) {
  const { lang, id } = await params;
  const dict = await getDictionary(lang);
  const product = await getProduct(id);

  if (!product) {
    notFound();
  }

  return (
    <div className="container mx-auto px-4 py-12">
      <Link
        href={`/${lang}`}
        className="inline-flex items-center text-blue-600 hover:underline mb-8 rtl:flex-row-reverse"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
          strokeWidth={1.5}
          stroke="currentColor"
          className={`w-4 h-4 ${lang === 'he' ? 'ml-2 rotate-180' : 'mr-2'}`}
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M10.5 19.5L3 12m0 0l7.5-7.5M3 12h18"
          />
        </svg>
        {dict.backToProducts}
      </Link>

      <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
        <div className="grid grid-cols-1 md:grid-cols-2">
          <div className="h-full">
            <ProductGallery 
              images={product.images || []} 
              mainImage={product.imageUrl} 
              alt={lang === "he" ? product.nameHe : product.nameEn} 
            />
          </div>
          <div className="p-8 md:p-12 flex flex-col justify-center">
            <div className="text-sm text-blue-600 font-bold uppercase tracking-wider mb-2">
              {lang === "he" ? product.category.nameHe : product.category.nameEn}
            </div>
            <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              {lang === "he" ? product.nameHe : product.nameEn}
            </h1>
            <div className="text-2xl font-bold text-gray-900 mb-6">
              ${product.price}
            </div>
            <div className="prose max-w-none text-gray-600 mb-8">
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                {dict.description}
              </h3>
              <p>
                {lang === "he" ? product.descriptionHe : product.descriptionEn}
              </p>
            </div>
            <AddToCartButton product={product} dict={dict} />
          </div>
        </div>
      </div>
    </div>
  );
}
