import React, { useState } from 'react';

export default function ReportItem() {
  const [formData, setFormData] = useState({
    name: '', category: '', date: '', location: '', description: '', contact: ''
  });

  const handleChange = e => setFormData({ ...formData, [e.target.name]: e.target.value });
  const handleSubmit = e => {
    e.preventDefault();
    console.log(formData);
  };

  return (
    <div className="p-6 max-w-lg mx-auto">
      <h1 className="text-2xl font-bold mb-4">Report Item</h1>
      <form onSubmit={handleSubmit} className="space-y-4">
        <input className="w-full border p-2 rounded" name="name" placeholder="Item Name" onChange={handleChange} />
        <input className="w-full border p-2 rounded" name="category" placeholder="Category" onChange={handleChange} />
        <input className="w-full border p-2 rounded" type="date" name="date" onChange={handleChange} />
        <input className="w-full border p-2 rounded" name="location" placeholder="Location" onChange={handleChange} />
        <textarea className="w-full border p-2 rounded" name="description" placeholder="Description" onChange={handleChange} />
        <input className="w-full border p-2 rounded" name="contact" placeholder="Contact Number" onChange={handleChange} />
        <button type="submit" className="bg-blue-600 text-white px-4 py-2 rounded">Submit</button>
      </form>
    </div>
  );
}
