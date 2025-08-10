import React from "react";
import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav className="bg-blue-800 text-white p-4 flex justify-between items-center">
      <div className="flex items-center space-x-3">
        <img src="/logo.png" alt="MVSR Logo" className="w-10 h-10" />
        <h1 className="font-bold text-lg">MVSR Lost & Found</h1>
      </div>
      <div className="hidden md:flex space-x-6">
        <Link to="/">Home</Link>
        <Link to="/dashboard">Lost Items</Link>
        <Link to="/dashboard">Found Items</Link>
        <Link to="/report">Report Item</Link>
        <Link to="/contact">Contact</Link>
      </div>
      <div className="space-x-3">
        <Link to="/login" className="bg-white text-blue-800 px-3 py-1 rounded">
          Login
        </Link>
        <Link
          to="/register"
          className="bg-yellow-400 text-black px-3 py-1 rounded"
        >
          Register
        </Link>
      </div>
    </nav>
  );
}
