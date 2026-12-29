
"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Search } from "lucide-react";

interface Listing {
  _id: string;
  title: string;
  description: string;
  price: number;
  category: string;
  condition: string;
  location: string;
  images: string[];
}

interface ListingsResponse {
  listings: Listing[];
  currentPage: number;
  totalPages: number;
  totalListings: number;
}

export default function ListingsPage() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("");
  const [condition, setCondition] = useState("");
  const [minPrice, setMinPrice] = useState("");
  const [maxPrice, setMaxPrice] = useState("");
  const [sort, setSort] = useState("");
  const [page, setPage] = useState(1);

  const [listings, setListings] = useState<Listing[]>([]);
  const [totalPages, setTotalPages] = useState(1);
  const [totalListings, setTotalListings] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const timer = setTimeout(async () => {
      try {
        setLoading(true);
        setError("");

        const params = new URLSearchParams();

        if (search) params.set("search", search);
        if (category) params.set("category", category);
        if (condition) params.set("condition", condition);
        if (minPrice) params.set("minPrice", minPrice);
        if (maxPrice) params.set("maxPrice", maxPrice);
        if (sort) params.set("sort", sort);

        params.set("page", String(page));
        params.set("limit", "6");

        const response = await fetch(
          `http://localhost:5000/api/listings?${params.toString()}`
        );

        if (!response.ok) {
          throw new Error("Failed to fetch listings");
        }

        const data: ListingsResponse = await response.json();

        setListings(data.listings);
        setTotalPages(data.totalPages);
        setTotalListings(data.totalListings);
      } catch {
        setError("Failed to load listings. Please try again.");
      } finally {
        setLoading(false);
      }
    }, 400);

    return () => clearTimeout(timer);
  }, [search, category, condition, minPrice, maxPrice, sort, page]);

  function resetPage() {
    setPage(1);
  }

  return (
    <main className="min-h-screen bg-gray-50 px-4 py-12">
      <div className="mx-auto max-w-7xl">
        <h1 className="text-3xl font-bold text-gray-900">
          Browse Listings
        </h1>

        <p className="mt-2 text-gray-600">
          Find the perfect pre-owned items from our community.
        </p>

        {/* Search and Filters */}
        <div className="mt-8 grid gap-4 md:grid-cols-3">
          <div className="flex items-center gap-3 rounded-xl border border-gray-200 bg-white px-4 py-3 shadow-sm">
            <Search className="text-gray-400" size={20} />
            <input
              type="text"
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                resetPage();
              }}
              placeholder="Search products..."
              className="w-full bg-transparent text-gray-700 outline-none"
            />
          </div>

          <select
            value={category}
            onChange={(e) => {
              setCategory(e.target.value);
              resetPage();
            }}
            className="rounded-xl border border-gray-200 bg-white px-4 py-3 text-gray-700 outline-none"
          >
            <option value="">All Categories</option>
            <option value="Electronics">Electronics</option>
            <option value="Furniture">Furniture</option>
            <option value="Vehicles">Vehicles</option>
            <option value="Books">Books</option>
            <option value="Fashion">Fashion</option>
            <option value="Home Appliances">Home Appliances</option>
          </select>

          <select
            value={condition}
            onChange={(e) => {
              setCondition(e.target.value);
              resetPage();
            }}
            className="rounded-xl border border-gray-200 bg-white px-4 py-3 text-gray-700 outline-none"
          >
            <option value="">All Conditions</option>
            <option value="new">New</option>
            <option value="like-new">Like New</option>
            <option value="used">Used</option>
            <option value="refurbished">Refurbished</option>
          </select>

          <input
            type="number"
            min="0"
            value={minPrice}
            onChange={(e) => {
              setMinPrice(e.target.value);
              resetPage();
            }}
            placeholder="Minimum Price (৳)"
            className="rounded-xl border border-gray-200 bg-white px-4 py-3 text-gray-700 outline-none"
          />

          <input
            type="number"
            min="0"
            value={maxPrice}
            onChange={(e) => {
              setMaxPrice(e.target.value);
              resetPage();
            }}
            placeholder="Maximum Price (৳)"
            className="rounded-xl border border-gray-200 bg-white px-4 py-3 text-gray-700 outline-none"
          />

          <select
            value={sort}
            onChange={(e) => {
              setSort(e.target.value);
              resetPage();
            }}
            className="rounded-xl border border-gray-200 bg-white px-4 py-3 text-gray-700 outline-none"
          >
            <option value="">Sort By</option>
            <option value="price-asc">Price: Low to High</option>
            <option value="price-desc">Price: High to Low</option>
            <option value="newest">Newest First</option>
          </select>
        </div>

        {/* Listings */}
        <section className="mt-10">
          <h2 className="mb-2 text-2xl font-semibold text-gray-900">
            Available Products
          </h2>

          <p className="mb-6 text-sm text-gray-500">
            {totalListings} products found
          </p>

          {loading && (
            <p className="text-gray-500">Loading listings...</p>
          )}

          {error && (
            <p className="text-red-500">{error}</p>
          )}

          {!loading && !error && listings.length === 0 && (
            <p className="text-gray-500">No listings found.</p>
          )}

          {!loading && !error && listings.length > 0 && (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {listings.map((listing) => (
                <div
                  key={listing._id}
                  className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm transition hover:shadow-md"
                >
                  <div className="relative h-52 w-full bg-gray-100">
                    {listing.images?.[0] && (
                      <Image
                        src={listing.images[0]}
                        alt={listing.title}
                        fill
                        unoptimized
                        className="object-cover"
                      />
                    )}
                  </div>

                  <div className="p-5">
                    <h3 className="text-lg font-semibold text-gray-900">
                      {listing.title}
                    </h3>

                    <p className="mt-2 line-clamp-2 text-sm text-gray-600">
                      {listing.description}
                    </p>

                    <p className="mt-3 text-xl font-bold text-orange-600">
                      ৳{listing.price.toLocaleString("en-BD")}
                    </p>

                    <div className="mt-3 flex flex-wrap gap-2 text-xs text-gray-500">
                      <span className="rounded-full bg-gray-100 px-3 py-1">
                        {listing.category}
                      </span>

                      <span className="rounded-full bg-gray-100 px-3 py-1">
                        {listing.condition}
                      </span>

                      <span className="rounded-full bg-gray-100 px-3 py-1">
                        {listing.location}
                      </span>
                    </div>

                    <Link
                      href={`/listings/${listing._id}`}
                      className="mt-5 block rounded-lg bg-orange-500 px-4 py-3 text-center font-medium text-white transition hover:bg-orange-600"
                    >
                      View Details
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Pagination */}
          {!loading && !error && totalPages > 1 && (
            <div className="mt-10 flex items-center justify-center gap-4">
              <button
                onClick={() => setPage((prev) => prev - 1)}
                disabled={page === 1}
                className="rounded-lg border border-gray-300 bg-white px-5 py-2 text-gray-700 transition hover:bg-gray-100 disabled:cursor-not-allowed disabled:opacity-50"
              >
                Previous
              </button>

              <span className="text-sm font-medium text-gray-700">
                Page {page} of {totalPages}
              </span>

              <button
                onClick={() => setPage((prev) => prev + 1)}
                disabled={page === totalPages}
                className="rounded-lg border border-gray-300 bg-white px-5 py-2 text-gray-700 transition hover:bg-gray-100 disabled:cursor-not-allowed disabled:opacity-50"
              >
                Next
              </button>
            </div>
          )}
        </section>
      </div>
    </main>
  );
}





