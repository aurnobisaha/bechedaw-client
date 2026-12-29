"use client";

import { useState } from "react";
import { Search } from "lucide-react";

export default function ListingsPage() {
  const [search, setSearch] = useState("");

  return (
    <main className="min-h-screen bg-gray-50 px-4 py-12">
      <div className="mx-auto max-w-7xl">
        <h1 className="text-3xl font-bold text-gray-900">
          Browse Listings
        </h1>

        <p className="mt-2 text-gray-600">
          Find the perfect pre-owned items from our community.
        </p>

        <div className="mt-8 max-w-2xl">
          <div className="flex items-center gap-3 rounded-xl border border-gray-200 bg-white px-4 py-3 shadow-sm">
            <Search className="text-gray-400" size={20} />

            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search products..."
              className="w-full bg-transparent text-gray-700 outline-none"
            />
          </div>
        </div>
      </div>
    </main>
  );
}