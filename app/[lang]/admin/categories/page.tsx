"use client";

import { useState, useEffect } from "react";
import axios from "axios";

type Category = {
  id: number;
  nameEn: string;
  nameHe: string;
};

export default function AdminCategories() {
  const [categories, setCategories] = useState<Category[]>([]);
  const [editingCategory, setEditingCategory] = useState<Category | null>(null);
  const [isCreating, setIsCreating] = useState(false);

  useEffect(() => {
    fetchCategories();
  }, []);

  const fetchCategories = async () => {
    const res = await axios.get("http://localhost:5090/api/categories");
    setCategories(res.data);
  };

  const handleDelete = async (id: number) => {
    if (confirm("Are you sure? This might affect products in this category.")) {
      await axios.delete(`http://localhost:5090/api/categories/${id}`);
      fetchCategories();
    }
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    const categoryData = editingCategory || ({} as Category);
    
    if (isCreating) {
      await axios.post("http://localhost:5090/api/categories", categoryData);
    } else {
      await axios.put(`http://localhost:5090/api/categories/${categoryData.id}`, categoryData);
    }
    
    setEditingCategory(null);
    setIsCreating(false);
    fetchCategories();
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold">Categories</h1>
        <button 
          onClick={() => { setIsCreating(true); setEditingCategory({} as Category); }}
          className="bg-green-500 text-white px-4 py-2 rounded"
        >
          Add Category
        </button>
      </div>

      {(editingCategory || isCreating) && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4">
          <div className="bg-white p-6 rounded max-w-md w-full">
            <h2 className="text-xl font-bold mb-4 text-gray-900">{isCreating ? "New Category" : "Edit Category"}</h2>
            <form onSubmit={handleSave} className="space-y-4">
              <div>
                <label className="block text-sm font-bold text-gray-800 mb-1">Name (EN)</label>
                <input 
                  className="w-full border p-2 rounded text-gray-900" 
                  value={editingCategory?.nameEn || ""} 
                  onChange={e => setEditingCategory({...editingCategory!, nameEn: e.target.value})}
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-bold text-gray-800 mb-1">Name (HE)</label>
                <input 
                  className="w-full border p-2 rounded text-gray-900" 
                  value={editingCategory?.nameHe || ""} 
                  onChange={e => setEditingCategory({...editingCategory!, nameHe: e.target.value})}
                  required
                />
              </div>
              <div className="flex justify-end space-x-2 mt-4">
                <button 
                  type="button"
                  onClick={() => { setEditingCategory(null); setIsCreating(false); }}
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

      <div className="bg-white rounded shadow">
        <table className="w-full">
          <thead className="bg-gray-100">
            <tr>
              <th className="p-4 text-left font-bold text-gray-900">ID</th>
              <th className="p-4 text-left font-bold text-gray-900">Name (EN)</th>
              <th className="p-4 text-left font-bold text-gray-900">Name (HE)</th>
              <th className="p-4 text-left font-bold text-gray-900">Actions</th>
            </tr>
          </thead>
          <tbody>
            {categories.map(category => (
              <tr key={category.id} className="border-t hover:bg-gray-50">
                <td className="p-4 text-gray-800">{category.id}</td>
                <td className="p-4 text-gray-800 font-medium">{category.nameEn}</td>
                <td className="p-4 text-gray-800">{category.nameHe}</td>
                <td className="p-4 space-x-2">
                  <button 
                    onClick={() => { setEditingCategory(category); setIsCreating(false); }}
                    className="text-blue-600 hover:underline"
                  >
                    Edit
                  </button>
                  <button 
                    onClick={() => handleDelete(category.id)}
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
