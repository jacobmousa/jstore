"use client";

import { useEffect, useState } from "react";
import { useSession } from "next-auth/react";
import axios from "axios";
import Link from "next/link";
import { Product } from "@/types";

type OrderItem = {
  id: number;
  productId: number;
  product: Product;
  quantity: number;
  price: number;
};

type Order = {
  id: number;
  customerName: string;
  customerEmail: string;
  customerAddress: string;
  orderDate: string;
  totalAmount: number;
  items: OrderItem[];
};

export default function MyOrdersPage({ params, dict }: { params: { lang: string }, dict: any }) {
  const { data: session, status } = useSession();
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const { lang } = params;

  useEffect(() => {
    if (status === "authenticated" && session?.user?.email) {
      fetchOrders(session.user.email);
    } else if (status === "unauthenticated") {
      setLoading(false);
    }
  }, [status, session]);

  const fetchOrders = async (email: string) => {
    try {
      const res = await axios.get(`http://localhost:5090/api/orders/user/${email}`);
      setOrders(res.data);
    } catch (error) {
      console.error("Failed to fetch orders", error);
    } finally {
      setLoading(false);
    }
  };

  if (status === "loading" || loading) {
    return <div className="container mx-auto px-4 py-8 text-center">{dict.loading}</div>;
  }

  if (status === "unauthenticated") {
    return (
      <div className="container mx-auto px-4 py-8 text-center">
        <p className="mb-4">Please login to view your orders.</p>
        <Link href="/api/auth/signin" className="text-blue-600 hover:underline">
          {dict.login}
        </Link>
      </div>
    );
  }

  if (orders.length === 0) {
    return (
      <div className="container mx-auto px-4 py-8 text-center">
        <h1 className="text-2xl font-bold mb-4">{dict.myOrders}</h1>
        <p>{dict.noOrders}</p>
        <Link href={`/${lang}`} className="text-blue-600 hover:underline mt-4 inline-block">
          {dict.backToProducts}
        </Link>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-2xl font-bold mb-6">{dict.myOrders}</h1>
      <div className="space-y-6">
        {orders.map((order) => (
          <div key={order.id} className="bg-white rounded-lg shadow overflow-hidden border border-gray-200">
            <div className="bg-gray-50 px-6 py-4 border-b border-gray-200 flex justify-between items-center flex-wrap gap-4">
              <div>
                <p className="text-sm text-gray-500 uppercase">{dict.orderId}</p>
                <p className="font-medium">#{order.id}</p>
              </div>
              <div>
                <p className="text-sm text-gray-500 uppercase">{dict.date}</p>
                <p className="font-medium">{new Date(order.orderDate).toLocaleDateString()}</p>
              </div>
              <div>
                <p className="text-sm text-gray-500 uppercase">{dict.total}</p>
                <p className="font-medium">${order.totalAmount}</p>
              </div>
            </div>
            <div className="p-6">
              <ul className="divide-y divide-gray-200">
                {order.items.map((item) => (
                  <li key={item.id} className="py-4 flex items-center">
                    <div className="h-16 w-16 flex-shrink-0 overflow-hidden rounded-md border border-gray-200">
                      <img
                        src={item.product?.imageUrl || "https://placehold.co/100"}
                        alt={lang === "he" ? item.product?.nameHe : item.product?.nameEn}
                        className="h-full w-full object-cover object-center"
                      />
                    </div>
                    <div className="ml-4 flex-1">
                      <div className="flex justify-between font-medium text-gray-900">
                        <h3>{lang === "he" ? item.product?.nameHe : item.product?.nameEn}</h3>
                        <p>${item.price * item.quantity}</p>
                      </div>
                      <p className="text-gray-500 text-sm">
                        {dict.quantity}: {item.quantity}
                      </p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
