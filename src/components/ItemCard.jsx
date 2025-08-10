import React from 'react';

export default function ItemCard({ item }) {
  return (
    <div className="bg-white shadow-md rounded-lg overflow-hidden hover:shadow-lg transition">
      <img src={item.image} alt={item.name} className="w-full h-48 object-cover" />
      <div className="p-4">
        <h2 className="font-bold text-lg">{item.name}</h2>
        <p className="text-sm text-gray-500">{item.date} — {item.location}</p>
        <p className="mt-2">{item.description}</p>
        <p className="mt-1 text-sm">Contact: {item.contact}</p>
      </div>
    </div>
  );
}
