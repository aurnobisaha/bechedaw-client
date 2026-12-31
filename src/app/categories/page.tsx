
"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Package } from "lucide-react";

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

const categories = [
  "Electronics",
  "Furniture",
  "Vehicles",
  "Books",
  "Fashion",
  "Home Appliances",
];

export default function CategoriesPage() {
  const [selectedCategory, setSelectedCategory] = useState("Electronics");
  const [listings, setListings] = useState<Listing[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchListings = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await fetch(
          `http://localhost:5000/api/listings?category=${encodeURIComponent(selectedCategory)}&limit=6`
        );

        if (!response.ok) {
          throw new Error("Failed to fetch listings");
        }

        const data = await response.json();
        setListings(data.listings);
      } catch {
        setError("Failed to load products. Please try again.");
      } finally {
        setLoading(false);
      }
    };

    fetchListings();
  }, [selectedCategory]);

  return (
    <main className="min-h-screen bg-gray-50 px-4 py-12">
      <div className="mx-auto max-w-7xl">
        <div className="text-center">
          <h1 className="text-3xl font-bold text-gray-900 sm:text-4xl">
            Explore Categories
          </h1>

          <p className="mt-3 text-gray-600">
            Find products from your favorite categories.
          </p>
        </div>

        {/* Category Buttons */}
        <div className="mt-10 flex flex-wrap justify-center gap-3">
          {categories.map((item) => (
            <button
              key={item}
              onClick={() => setSelectedCategory(item)}
              className={`rounded-full px-5 py-3 font-medium transition ${
                selectedCategory === item
                  ? "bg-orange-500 text-white"
                  : "border border-gray-200 bg-white text-gray-700 hover:border-orange-500 hover:text-orange-500"
              }`}
            >
              {item}
            </button>
          ))}
        </div>

        {/* Category Listings */}
        <section className="mt-12">
          <h2 className="mb-6 text-2xl font-semibold text-gray-900">
            {selectedCategory}
          </h2>

          {loading && (
            <p className="text-gray-500">Loading products...</p>
          )}

          {error && (
            <p className="text-red-500">{error}</p>
          )}

          {!loading && !error && listings.length === 0 && (
            <div className="rounded-xl border border-gray-200 bg-white py-16 text-center">
              <Package className="mx-auto text-gray-400" size={45} />

              <h3 className="mt-4 text-lg font-semibold text-gray-800">
                No Products Found
              </h3>

              <p className="mt-2 text-gray-500">
                There are no products in this category yet.
              </p>
            </div>
          )}

          {!loading && !error && listings.length > 0 && (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {listings.map((listing) => (
                <div
                  key={listing._id}
                  className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm transition hover:shadow-md"
                >
                  <div className="relative h-52 w-full bg-gray-100">
                    {listing.images?.[0] ? (
                      <Image
                        src={listing.images[0]}
                        alt={listing.title}
                        fill
                        unoptimized
                        className="object-cover"
                      />
                    ) : (
                      <div className="flex h-full items-center justify-center text-gray-400">
                        <Package size={40} />
                      </div>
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

                    <p className="mt-2 text-sm text-gray-500">
                      {listing.location}
                    </p>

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
        </section>
      </div>
    </main>
  );
}
