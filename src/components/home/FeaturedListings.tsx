
"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { MapPin, Package } from "lucide-react";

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

export default function FeaturedListings() {
  const [listings, setListings] = useState<Listing[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function getListings() {
      try {
        const response = await fetch(
          "http://localhost:5000/api/listings?featured=true&limit=4"
        );

        if (!response.ok) {
          throw new Error("Failed to load listings");
        }

        const data: ListingsResponse = await response.json();
        setListings(data.listings);
      } catch {
        setError("Could not load listings. Please try again later.");
      } finally {
        setLoading(false);
      }
    }

    getListings();
  }, []);

  return (
    <section className="bg-white px-5 py-16">
      <div className="mx-auto max-w-7xl">
        <div className="mb-10 text-center">
          <p className="font-semibold text-orange-500">
            Discover Great Deals
          </p>

          <h2 className="mt-2 text-3xl font-extrabold text-gray-900 md:text-4xl">
            Featured Listings
          </h2>

          <p className="mx-auto mt-3 max-w-xl text-gray-600">
            Explore quality pre-owned products at affordable prices.
          </p>
        </div>

        {loading ? (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {[1, 2, 3, 4].map((item) => (
              <div
                key={item}
                className="animate-pulse overflow-hidden rounded-xl border border-gray-200"
              >
                <div className="h-52 bg-gray-200" />
                <div className="space-y-3 p-4">
                  <div className="h-4 w-3/4 rounded bg-gray-200" />
                  <div className="h-3 w-full rounded bg-gray-200" />
                  <div className="h-5 w-1/2 rounded bg-gray-200" />
                </div>
              </div>
            ))}
          </div>
        ) : error ? (
          <p className="py-10 text-center text-red-500">{error}</p>
        ) : listings.length === 0 ? (
          <div className="py-12 text-center">
            <Package size={45} className="mx-auto text-gray-400" />
            <h3 className="mt-4 text-xl font-bold text-gray-800">
              No Listings Available
            </h3>
            <p className="mt-2 text-gray-500">
              There are no featured listings right now. Please check back later.
            </p>
          </div>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {listings.map((listing) => (
              <div
                key={listing._id}
                className="overflow-hidden rounded-xl border border-gray-200 transition hover:-translate-y-1 hover:shadow-lg"
              >
                <div className="relative h-52 bg-gray-100">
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
                      No Image
                    </div>
                  )}
                </div>

                <div className="p-4">
                  <p className="text-xs font-semibold text-orange-500">
                    {listing.category}
                  </p>

                  <h3 className="mt-2 truncate text-lg font-bold text-gray-900">
                    {listing.title}
                  </h3>

                  <p className="mt-2 line-clamp-2 text-sm text-gray-600">
                    {listing.description}
                  </p>

                  <p className="mt-3 text-xl font-extrabold text-orange-600">
                    ৳{listing.price.toLocaleString("en-BD")}
                  </p>

                  <div className="mt-3 flex flex-wrap gap-2 text-xs text-gray-500">
                    <span className="rounded bg-gray-100 px-2 py-1">
                      {listing.condition}
                    </span>

                    <span className="flex items-center gap-1">
                      <MapPin size={13} />
                      {listing.location}
                    </span>
                  </div>

                  <Link
                    href={`/listings/${listing._id}`}
                    className="mt-4 block rounded-lg bg-orange-500 py-2.5 text-center text-sm font-semibold text-white transition hover:bg-orange-600"
                  >
                    View Details
                  </Link>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
