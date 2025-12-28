"use client";

import { useState, useEffect } from "react";
import axios from "axios";

type Product = {
  id: number;
  nameEn: string;
  nameHe: string;
  descriptionEn: string;
  descriptionHe: string;
  price: number;
  categoryId: number;
  imageUrl: string;
  images?: { id: number; url: string }[];
  isFeatured: boolean;
};

type Category = {
  id: number;
  nameEn: string;
};

export default function AdminProducts() {
  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [isCreating, setIsCreating] = useState(false);

  useEffect(() => {
    fetchProducts();
    fetchCategories();
  }, []);

  const fetchProducts = async () => {
    const res = await axios.get("http://localhost:5090/api/products");
    setProducts(res.data);
  };

  const fetchCategories = async () => {
    const res = await axios.get("http://localhost:5090/api/categories");
    setCategories(res.data);
  };

  const handleDelete = async (id: number) => {
    if (confirm("Are you sure?")) {
      await axios.delete(`http://localhost:5090/api/products/${id}`);
      fetchProducts();
    }
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    const productData = editingProduct || ({} as Product);
    
    // Basic validation/defaults
    if (!productData.categoryId) productData.categoryId = categories[0]?.id;

    if (isCreating) {
      await axios.post("http://localhost:5090/api/products", productData);
    } else {
      await axios.put(`http://localhost:5090/api/products/${productData.id}`, productData);
    }
    
    setEditingProduct(null);
    setIsCreating(false);
    fetchProducts();
  };

  const toggleFeatured = async (product: Product) => {
    const updated = { ...product, isFeatured: !product.isFeatured };
    await axios.put(`http://localhost:5090/api/products/${product.id}`, updated);
    fetchProducts();
  };

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>, isMain: boolean) => {
    if (!e.target.files || e.target.files.length === 0) return;
    
    const file = e.target.files[0];
    const formData = new FormData();
    formData.append("file", file);

    try {
      const res = await axios.post("http://localhost:5090/api/upload", formData, {
        headers: { "Content-Type": "multipart/form-data" }
      });
      
      if (isMain) {
        setEditingProduct({...editingProduct!, imageUrl: res.data.url});
      } else {
        const newImage = { id: 0, url: res.data.url };
        setEditingProduct({
          ...editingProduct!, 
          images: [...(editingProduct?.images || []), newImage]
        });
      }
    } catch (error) {
      console.error("Upload failed", error);
      alert("Upload failed");
    }
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold">Products</h1>
        <button 
          onClick={() => { setIsCreating(true); setEditingProduct({} as Product); }}
          className="bg-green-500 text-white px-4 py-2 rounded"
        >
          Add Product
        </button>
      </div>

      {(editingProduct || isCreating) && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4">
          <div className="bg-white p-6 rounded max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <h2 className="text-xl font-bold mb-4 text-gray-900">{isCreating ? "New Product" : "Edit Product"}</h2>
            <form onSubmit={handleSave} className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-bold text-gray-800 mb-1">Name (EN)</label>
                  <input 
                    className="w-full border p-2 rounded text-gray-900" 
                    value={editingProduct?.nameEn || ""} 
                    onChange={e => setEditingProduct({...editingProduct!, nameEn: e.target.value})}
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-bold text-gray-800 mb-1">Name (HE)</label>
                  <input 
                    className="w-full border p-2 rounded text-gray-900" 
                    value={editingProduct?.nameHe || ""} 
                    onChange={e => setEditingProduct({...editingProduct!, nameHe: e.target.value})}
                    required
                  />
                </div>
                <div className="col-span-2">
                  <label className="block text-sm font-bold text-gray-800 mb-1">Description (EN)</label>
                  <textarea 
                    className="w-full border p-2 rounded text-gray-900" 
                    value={editingProduct?.descriptionEn || ""} 
                    onChange={e => setEditingProduct({...editingProduct!, descriptionEn: e.target.value})}
                  />
                </div>
                <div className="col-span-2">
                  <label className="block text-sm font-bold text-gray-800 mb-1">Description (HE)</label>
                  <textarea 
                    className="w-full border p-2 rounded text-gray-900" 
                    value={editingProduct?.descriptionHe || ""} 
                    onChange={e => setEditingProduct({...editingProduct!, descriptionHe: e.target.value})}
                  />
                </div>
                <div>
                  <label className="block text-sm font-bold text-gray-800 mb-1">Price</label>
                  <input 
                    type="number"
                    className="w-full border p-2 rounded text-gray-900" 
                    value={editingProduct?.price || 0} 
                    onChange={e => setEditingProduct({...editingProduct!, price: Number(e.target.value)})}
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-bold text-gray-800 mb-1">Category</label>
                  <select 
                    className="w-full border p-2 rounded text-gray-900" 
                    value={editingProduct?.categoryId || ""} 
                    onChange={e => setEditingProduct({...editingProduct!, categoryId: Number(e.target.value)})}
                    required
                  >
                    <option value="">Select Category</option>
                    {categories.map(c => (
                      <option key={c.id} value={c.id}>{c.nameEn}</option>
                    ))}
                  </select>
                </div>
                <div className="col-span-2">
                  <label className="block text-sm font-bold text-gray-800 mb-1">Main Image URL</label>
                  <div className="flex gap-2">
                    <input 
                      className="w-full border p-2 rounded text-gray-900" 
                      value={editingProduct?.imageUrl || ""} 
                      onChange={e => setEditingProduct({...editingProduct!, imageUrl: e.target.value})}
                    />
                    <input 
                      type="file" 
                      className="hidden" 
                      id="main-image-upload"
                      onChange={e => handleFileUpload(e, true)}
                    />
                    <label 
                      htmlFor="main-image-upload"
                      className="bg-gray-200 text-gray-800 px-4 py-2 rounded cursor-pointer hover:bg-gray-300"
                    >
                      Upload
                    </label>
                  </div>
                </div>
                <div className="col-span-2">
                  <label className="block text-sm font-bold text-gray-800 mb-1">Additional Images (One per line)</label>
                  <div className="flex gap-2 mb-2">
                    <input 
                      type="file" 
                      className="hidden" 
                      id="additional-image-upload"
                      onChange={e => handleFileUpload(e, false)}
                    />
                    <label 
                      htmlFor="additional-image-upload"
                      className="bg-gray-200 text-gray-800 px-4 py-2 rounded cursor-pointer hover:bg-gray-300"
                    >
                      Upload New Image
                    </label>
                  </div>
                  <textarea 
                    className="w-full border p-2 rounded text-gray-900 h-24" 
                    value={editingProduct?.images?.map(i => i.url).join('\n') || ""} 
                    onChange={e => {
                      const urls = e.target.value.split('\n').filter(u => u.trim());
                      const newImages = urls.map((url, idx) => ({ 
                        id: editingProduct?.images?.[idx]?.id || 0, 
                        url: url.trim() 
                      }));
                      setEditingProduct({...editingProduct!, images: newImages});
                    }}
                    placeholder="https://example.com/image1.jpg&#10;https://example.com/image2.jpg"
                  />
                </div>
                <div className="col-span-2">
                  <label className="flex items-center space-x-2 text-gray-800">
                    <input 
                      type="checkbox"
                      checked={editingProduct?.isFeatured || false} 
                      onChange={e => setEditingProduct({...editingProduct!, isFeatured: e.target.checked})}
                    />
                    <span className="font-medium">Featured (Show in Carousel)</span>
                  </label>
                </div>
              </div>
              <div className="flex justify-end space-x-2 mt-4">
                <button 
                  type="button"
                  onClick={() => { setEditingProduct(null); setIsCreating(false); }}
                  className="bg-gray-500 text-white px-4 py-2 rounded"
                >
                  Cancel
                </button>
                <button 
                  type="submit"
                  className="bg-blue-500 text-white px-4 py-2 rounded"
                >
                  Save
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      <div className="bg-white rounded shadow overflow-x-auto">
        <table className="w-full">
          <thead className="bg-gray-100">
            <tr>
              <th className="p-4 text-left font-bold text-gray-900">ID</th>
              <th className="p-4 text-left font-bold text-gray-900">Image</th>
              <th className="p-4 text-left font-bold text-gray-900">Name</th>
              <th className="p-4 text-left font-bold text-gray-900">Price</th>
              <th className="p-4 text-left font-bold text-gray-900">Featured</th>
              <th className="p-4 text-left font-bold text-gray-900">Actions</th>
            </tr>
          </thead>
          <tbody>
            {products.map(product => (
              <tr key={product.id} className="border-t hover:bg-gray-50">
                <td className="p-4 text-gray-800">{product.id}</td>
                <td className="p-4">
                  <img src={product.imageUrl} alt={product.nameEn} className="w-12 h-12 object-cover rounded" />
                </td>
                <td className="p-4 text-gray-800 font-medium">{product.nameEn}</td>
                <td className="p-4 text-gray-800">${product.price}</td>
                <td className="p-4">
                  <button 
                    onClick={() => toggleFeatured(product)}
                    className={`px-2 py-1 rounded text-xs ${product.isFeatured ? 'bg-yellow-100 text-yellow-800' : 'bg-gray-100 text-gray-800'}`}
                  >
                    {product.isFeatured ? '★ Featured' : '☆ Normal'}
                  </button>
                </td>
                <td className="p-4 space-x-2">
                  <button 
                    onClick={() => { setEditingProduct(product); setIsCreating(false); }}
                    className="text-blue-600 hover:underline"
                  >
                    Edit
                  </button>
                  <button 
                    onClick={() => handleDelete(product.id)}
                    className="text-red-600 hover:underline"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
