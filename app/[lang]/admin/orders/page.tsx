"use client";

import { useState, useEffect } from "react";
import axios from "axios";

type OrderItem = {
  id: number;
  productId: number;
  product: {
    nameEn: string;
    imageUrl: string;
  };
  quantity: number;
  price: number;
};

type Order = {
  id: number;
  customerName: string;
  customerEmail: string;
  customerAddress: string;
  orderDate: string;
  status: string;
  items: OrderItem[];
};

export default function AdminOrders() {
  const [orders, setOrders] = useState<Order[]>([]);

  useEffect(() => {
    fetchOrders();
  }, []);

  const fetchOrders = async () => {
    const res = await axios.get("http://localhost:5090/api/orders");
    setOrders(res.data);
  };

  const updateStatus = async (id: number, status: string) => {
    await axios.put(`http://localhost:5090/api/orders/${id}/status`, status, {
      headers: { "Content-Type": "application/json" }
    });
    fetchOrders();
  };

  return (
    <div>
      <h1 className="text-3xl font-bold mb-6">Orders</h1>
      
      <div className="space-y-6">
        {orders.map(order => (
          <div key={order.id} className="bg-white p-6 rounded shadow">
            <div className="flex justify-between items-start mb-4">
              <div>
                <h3 className="text-xl font-bold">Order #{order.id}</h3>
                <p className="text-gray-800 font-medium">{new Date(order.orderDate).toLocaleString()}</p>
                <p className="text-gray-800">{order.customerName} ({order.customerEmail})</p>
                <p className="text-gray-800">{order.customerAddress}</p>
              </div>
              <div className="flex items-center space-x-2">
                <span className={`px-3 py-1 rounded-full text-sm font-semibold 
                  ${order.status === 'Pending' ? 'bg-yellow-100 text-yellow-800' : 
                    order.status === 'Shipped' ? 'bg-blue-100 text-blue-800' : 
                    'bg-green-100 text-green-800'}`}>
                  {order.status}
                </span>
                <select 
                  value={order.status}
                  onChange={(e) => updateStatus(order.id, e.target.value)}
                  className="border rounded p-1 text-sm"
                >
                  <option value="Pending">Pending</option>
                  <option value="Shipped">Shipped</option>
                  <option value="Delivered">Delivered</option>
                  <option value="Cancelled">Cancelled</option>
                </select>
              </div>
            </div>
            
            <div className="border-t pt-4">
              <h4 className="font-semibold mb-2">Items:</h4>
              <ul className="space-y-2">
                {order.items.map(item => (
                  <li key={item.id} className="flex items-center space-x-4">
                    <img src={item.product?.imageUrl} alt={item.product?.nameEn} className="w-10 h-10 object-cover rounded" />
                    <div className="flex-1">
                      <p className="font-medium text-gray-900">{item.product?.nameEn}</p>
                      <p className="text-sm text-gray-700">Qty: {item.quantity} x ${item.price}</p>
                    </div>
                    <p className="font-semibold">${item.quantity * item.price}</p>
                  </li>
                ))}
              </ul>
              <div className="mt-4 text-right font-bold text-lg">
                Total: ${order.items.reduce((sum, item) => sum + (item.quantity * item.price), 0)}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
