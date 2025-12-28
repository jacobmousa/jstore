"use client";

import { useState, useEffect } from "react";
import { useCart } from "@/context/CartContext";
import { useSession } from "next-auth/react";
import axios from "axios";
import { useRouter } from "next/navigation";

export default function CheckoutForm({ dict, lang }: { dict: any; lang: string }) {
  const { items, cartTotal, clearCart } = useCart();
  const { data: session } = useSession();
  const router = useRouter();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    address: "",
  });

  useEffect(() => {
    if (session?.user) {
      setFormData(prev => ({
        ...prev,
        name: session.user?.name || "",
        email: session.user?.email || "",
      }));
    }
  }, [session]);

  const [status, setStatus] = useState<"idle" | "processing" | "success" | "error">("idle");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("processing");

    try {
      const orderData = {
        customerName: formData.name,
        customerEmail: formData.email,
        customerAddress: formData.address,
        items: items.map((item) => ({
          productId: item.id,
          quantity: item.quantity,
        })),
      };

      await axios.post("http://localhost:5090/api/orders", orderData);
      
      clearCart();
      setStatus("success");
    } catch (error) {
      console.error("Order failed", error);
      setStatus("error");
    }
  };

  if (status === "success") {
    return (
      <div className="text-center py-12">
        <div className="text-green-600 text-5xl mb-4">✓</div>
        <h2 className="text-2xl font-bold mb-2">{dict.orderSuccess}</h2>
        <p className="text-gray-600 mb-6">Thank you for your purchase.</p>
        <button
          onClick={() => router.push(`/${lang}`)}
          className="bg-blue-600 text-white px-6 py-2 rounded hover:bg-blue-700"
        >
          {dict.backToProducts}
        </button>
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="text-center py-12">
        <p className="text-xl mb-4">{dict.emptyCart}</p>
        <button
          onClick={() => router.push(`/${lang}`)}
          className="bg-blue-600 text-white px-6 py-2 rounded hover:bg-blue-700"
        >
          {dict.backToProducts}
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto bg-white p-8 rounded-lg shadow">
      <h2 className="text-2xl font-bold mb-6">{dict.checkout}</h2>
      
      <div className="mb-8 border-b pb-4">
        <h3 className="font-semibold mb-2">{dict.yourCart}</h3>
        <div className="space-y-2">
          {items.map(item => (
            <div key={item.id} className="flex justify-between text-sm">
              <span>{item.quantity}x {lang === 'he' ? item.nameHe : item.nameEn}</span>
              <span>${item.price * item.quantity}</span>
            </div>
          ))}
        </div>
        <div className="flex justify-between font-bold mt-4 text-lg">
          <span>{dict.total}</span>
          <span>${cartTotal}</span>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">{dict.name}</label>
          <input
            type="text"
            required
            className="w-full border rounded-md px-3 py-2 focus:ring-2 focus:ring-blue-500 outline-none"
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
          />
        </div>
        
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">{dict.email}</label>
          <input
            type="email"
            required
            className="w-full border rounded-md px-3 py-2 focus:ring-2 focus:ring-blue-500 outline-none"
            value={formData.email}
            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
          />
        </div>
        
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">{dict.address}</label>
          <textarea
            required
            rows={3}
            className="w-full border rounded-md px-3 py-2 focus:ring-2 focus:ring-blue-500 outline-none"
            value={formData.address}
            onChange={(e) => setFormData({ ...formData, address: e.target.value })}
          />
        </div>

        {status === "error" && (
          <div className="text-red-600 text-sm">{dict.orderError}</div>
        )}

        <button
          type="submit"
          disabled={status === "processing"}
          className="w-full bg-blue-600 text-white py-3 rounded-md font-semibold hover:bg-blue-700 transition disabled:opacity-50"
        >
          {status === "processing" ? dict.processing : dict.placeOrder}
        </button>
      </form>
    </div>
  );
}
