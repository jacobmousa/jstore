"use client";

import { useState } from "react";

export default function ProductGallery({ 
  images, 
  mainImage, 
  alt 
}: { 
  images: { id: number; url: string }[]; 
  mainImage: string; 
  alt: string; 
}) {
  const [selectedImage, setSelectedImage] = useState(mainImage);
  const allImages = [mainImage, ...(images?.map(i => i.url) || [])].filter((v, i, a) => a.indexOf(v) === i);

  return (
    <div className="h-full flex flex-col">
      <div className="flex-1 bg-gray-100 relative h-96 md:h-[500px]">
        <img
          src={selectedImage}
          alt={alt}
          className="absolute inset-0 w-full h-full object-cover"
        />
      </div>
      {allImages.length > 1 && (
        <div className="flex space-x-2 p-4 overflow-x-auto bg-white border-t">
          {allImages.map((img, idx) => (
            <button
              key={idx}
              onClick={() => setSelectedImage(img)}
              className={`flex-shrink-0 w-20 h-20 border-2 rounded overflow-hidden ${
                selectedImage === img ? "border-blue-500" : "border-transparent"
              }`}
            >
              <img src={img} alt="" className="w-full h-full object-cover" />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
