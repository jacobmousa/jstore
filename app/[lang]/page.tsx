import { getDictionary } from "@/lib/get-dictionary";
import axios from "axios";
import ProductCard from "@/components/ProductCard";
import ProductCarousel from "@/components/ProductCarousel";
import CategoryFilter from "@/components/CategoryFilter";
import { Product, Category } from "@/types";

async function getProducts(search?: string, categoryId?: string, isFeatured?: boolean) {
  try {
    const params = new URLSearchParams();
    if (search) params.append("search", search);
    if (categoryId) params.append("categoryId", categoryId);
    if (isFeatured !== undefined) params.append("isFeatured", isFeatured.toString());

    const res = await axios.get(`http://localhost:5090/api/products?${params.toString()}`);
    return res.data as Product[];
  } catch (error) {
    console.error("Failed to fetch products", error);
    return [];
  }
}

async function getCategories() {
  try {
    const res = await axios.get("http://localhost:5090/api/categories");
    return res.data as Category[];
  } catch (error) {
    console.error("Failed to fetch categories", error);
    return [];
  }
}

export default async function Home({
  params,
  searchParams,
}: {
  params: Promise<{ lang: string }>;
  searchParams: Promise<{ search?: string; categoryId?: string }>;
}) {
  const { lang } = await params;
  const { search, categoryId } = await searchParams;
  const dict = await getDictionary(lang);
  
  // Fetch data in parallel
  const [products, featuredProducts, categories] = await Promise.all([
    getProducts(search, categoryId),
    getProducts(undefined, undefined, true),
    getCategories()
  ]);

  return (
    <div>
      {/* Hero Carousel - Show featured products */}
      {!search && !categoryId && featuredProducts.length > 0 && (
        <ProductCarousel products={featuredProducts.slice(0, 5)} lang={lang} dict={dict} />
      )}

      <div className="container mx-auto px-4 py-12">
        <section id="products">
          <div className="flex flex-col md:flex-row justify-between items-end mb-8 gap-4">
            <div>
              <h2 className="text-3xl font-bold text-gray-800">{dict.products}</h2>
              <div className="h-1 bg-blue-600 w-20 rounded mt-2"></div>
            </div>
            {search && (
               <p className="text-gray-600">
                 {dict.searchResultsFor || "Search results for"}: <span className="font-bold">"{search}"</span>
               </p>
            )}
          </div>

          <CategoryFilter categories={categories} lang={lang} dict={dict} />
          
          {products.length === 0 ? (
            <div className="text-center py-12 text-gray-500">
              <p className="text-xl">{dict.noProductsFound || "No products found matching your criteria."}</p>
              <a href={`/${lang}`} className="text-blue-600 hover:underline mt-2 inline-block">
                {dict.clearFilters || "Clear Filters"}
              </a>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
              {products.map((product) => (
                <ProductCard key={product.id} product={product} lang={lang} dict={dict} />
              ))}
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
