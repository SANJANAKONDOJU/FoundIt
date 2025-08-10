import React from 'react';
import { lostItems, foundItems } from '../data/items';
import ItemCard from '../components/ItemCard';

export default function Dashboard() {
  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Lost Items</h1>
      <div className="grid md:grid-cols-3 gap-6 mb-8">
        {lostItems.map(item => <ItemCard key={item.id} item={item} type="lost" />)}
      </div>
      <h1 className="text-2xl font-bold mb-4">Found Items</h1>
      <div className="grid md:grid-cols-3 gap-6">
        {foundItems.map(item => <ItemCard key={item.id} item={item} type="found" />)}
      </div>
    </div>
  );
}
