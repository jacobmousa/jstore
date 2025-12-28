"use client";

import Link from 'next/link';
import { useCart } from '@/context/CartContext';
import { useSession, signIn, signOut } from "next-auth/react";
import { useRouter, useSearchParams } from 'next/navigation';
import { useState } from 'react';

export default function Header({ lang, dict }: { lang: string, dict: any }) {
  const { cartCount } = useCart();
  const { data: session } = useSession();
  const router = useRouter();
  const [search, setSearch] = useState("");

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (search.trim()) {
      router.push(`/${lang}?search=${encodeURIComponent(search)}`);
    } else {
      router.push(`/${lang}`);
    }
  };

  return (
    <header className="bg-white shadow-md sticky top-0 z-50">
      <div className="container mx-auto px-4 py-4 flex justify-between items-center">
        <Link href={`/${lang}`} className="text-2xl font-bold text-blue-600">
          JStore
        </Link>

        <nav className="hidden md:flex space-x-6 rtl:space-x-reverse">
          <Link href={`/${lang}`} className="text-gray-600 hover:text-blue-600 transition">
            {dict.home}
          </Link>
          <Link href={`/${lang}#products`} className="text-gray-600 hover:text-blue-600 transition">
            {dict.products}
          </Link>
          <Link href={`/${lang}#categories`} className="text-gray-600 hover:text-blue-600 transition">
            {dict.categories}
          </Link>
          {session && (
            <>
              <Link href={`/${lang}/my-orders`} className="text-gray-600 hover:text-blue-600 transition">
                {dict.myOrders}
              </Link>
              {session.user?.email === 'admin@test.com' && (
                <Link href={`/${lang}/admin`} className="text-red-600 hover:text-red-800 font-bold transition">
                  Admin
                </Link>
              )}
            </>
          )}
        </nav>

        <div className="flex items-center space-x-4 rtl:space-x-reverse">
          <form onSubmit={handleSearch} className="relative hidden sm:block">
            <input 
              type="text" 
              placeholder={dict.search} 
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="border rounded-full px-4 py-1 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </form>
          
          <Link href={`/${lang}/cart`} className="text-gray-600 hover:text-blue-600 relative">
            <span className="sr-only">{dict.cart}</span>
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
              <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 3h1.386c.51 0 .955.343 1.087.835l.383 1.437M7.5 14.25a3 3 0 00-3 3h15.75m-12.75-3h11.218c1.121-2.3 2.1-4.684 2.924-7.138a60.114 60.114 0 00-16.536-1.84M7.5 14.25L5.106 5.272M6 20.25a.75.75 0 11-1.5 0 .75.75 0 011.5 0zm12.75 0a.75.75 0 11-1.5 0 .75.75 0 011.5 0z" />
            </svg>
            {cartCount > 0 && (
              <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs font-bold rounded-full h-5 w-5 flex items-center justify-center">
                {cartCount}
              </span>
            )}
          </Link>

          {session ? (
            <div className="flex items-center gap-2">
              <span className="text-sm hidden md:inline">{session.user?.name}</span>
              <button onClick={() => signOut()} className="text-sm text-red-600 hover:text-red-800">
                {dict.logout}
              </button>
            </div>
          ) : (
            <button onClick={() => signIn()} className="text-sm text-blue-600 hover:text-blue-800 font-medium">
              {dict.login}
            </button>
          )}

          <div className="flex space-x-2 rtl:space-x-reverse text-sm font-medium">
            <Link href="/en" className={`hover:text-blue-600 ${lang === 'en' ? 'text-blue-600' : 'text-gray-500'}`}>EN</Link>
            <span className="text-gray-300">|</span>
            <Link href="/he" className={`hover:text-blue-600 ${lang === 'he' ? 'text-blue-600' : 'text-gray-500'}`}>HE</Link>
          </div>
        </div>
      </div>
    </header>
  );
}
