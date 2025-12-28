import AdminGuard from "@/components/AdminGuard";
import Link from "next/link";

export default async function AdminLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  return (
    <AdminGuard>
      <div className="flex min-h-screen">
        <aside className="w-64 bg-gray-800 text-white p-6">
          <h2 className="text-2xl font-bold mb-6">JStore Admin</h2>
          <nav className="space-y-4">
            <Link href={`/${lang}/admin`} className="block hover:text-gray-300">Dashboard</Link>
            <Link href={`/${lang}/admin/products`} className="block hover:text-gray-300">Products</Link>
            <Link href={`/${lang}/admin/categories`} className="block hover:text-gray-300">Categories</Link>
            <Link href={`/${lang}/admin/orders`} className="block hover:text-gray-300">Orders</Link>
            <Link href={`/${lang}/admin/settings`} className="block hover:text-gray-300">Settings</Link>
            <Link href={`/${lang}`} className="block hover:text-gray-300 mt-8 border-t pt-4">Back to Store</Link>
          </nav>
        </aside>
        <main className="flex-1 p-8 bg-gray-100">
          {children}
        </main>
      </div>
    </AdminGuard>
  );
}
