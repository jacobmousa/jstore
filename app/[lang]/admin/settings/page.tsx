"use client";

import { useState, useEffect } from "react";
import axios from "axios";

type AppSetting = {
  id: number;
  key: string;
  value: string;
};

export default function AdminSettings() {
  const [settings, setSettings] = useState<AppSetting[]>([]);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  useEffect(() => {
    fetchSettings();
  }, []);

  const fetchSettings = async () => {
    try {
      const res = await axios.get("http://localhost:5090/api/settings");
      setSettings(res.data);
    } catch (error) {
      console.error("Failed to fetch settings", error);
    }
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setMessage("");
    try {
      await axios.post("http://localhost:5090/api/settings", settings);
      setMessage("Settings saved successfully!");
    } catch (error) {
      console.error("Failed to save settings", error);
      setMessage("Failed to save settings.");
    } finally {
      setLoading(false);
    }
  };

  const updateSetting = (key: string, value: string) => {
    const existing = settings.find(s => s.key === key);
    if (existing) {
      setSettings(settings.map(s => s.key === key ? { ...s, value } : s));
    } else {
      setSettings([...settings, { id: 0, key, value }]);
    }
  };

  const getSettingValue = (key: string) => {
    return settings.find(s => s.key === key)?.value || "";
  };

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-6 text-gray-800">Site Configuration</h1>
      
      {message && (
        <div className={`p-4 mb-4 rounded ${message.includes("success") ? "bg-green-100 text-green-800" : "bg-red-100 text-red-800"}`}>
          {message}
        </div>
      )}

      <form onSubmit={handleSave} className="bg-white p-6 rounded shadow max-w-2xl">
        <h2 className="text-xl font-semibold mb-4 text-gray-700">AWS S3 Settings</h2>
        
        <div className="mb-4">
          <label className="block text-sm font-bold text-gray-700 mb-1">AWS Access Key</label>
          <input 
            type="text" 
            className="w-full border p-2 rounded text-gray-900"
            value={getSettingValue("AWS_AccessKey")}
            onChange={e => updateSetting("AWS_AccessKey", e.target.value)}
          />
        </div>

        <div className="mb-4">
          <label className="block text-sm font-bold text-gray-700 mb-1">AWS Secret Key</label>
          <input 
            type="password" 
            className="w-full border p-2 rounded text-gray-900"
            value={getSettingValue("AWS_SecretKey")}
            onChange={e => updateSetting("AWS_SecretKey", e.target.value)}
          />
        </div>

        <div className="mb-4">
          <label className="block text-sm font-bold text-gray-700 mb-1">Bucket Name</label>
          <input 
            type="text" 
            className="w-full border p-2 rounded text-gray-900"
            value={getSettingValue("AWS_BucketName")}
            onChange={e => updateSetting("AWS_BucketName", e.target.value)}
          />
        </div>

        <div className="mb-4">
          <label className="block text-sm font-bold text-gray-700 mb-1">Region</label>
          <input 
            type="text" 
            className="w-full border p-2 rounded text-gray-900"
            value={getSettingValue("AWS_Region")}
            onChange={e => updateSetting("AWS_Region", e.target.value)}
            placeholder="e.g., us-east-1"
          />
        </div>

        <button 
          type="submit" 
          disabled={loading}
          className="bg-blue-600 text-white px-6 py-2 rounded hover:bg-blue-700 disabled:bg-blue-300"
        >
          {loading ? "Saving..." : "Save Settings"}
        </button>
      </form>
    </div>
  );
}
