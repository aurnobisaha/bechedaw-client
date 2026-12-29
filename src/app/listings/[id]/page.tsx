"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, MapPin, Tag, Package } from "lucide-react";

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

export default function ListingDetailsPage() {
  const params = useParams<{ id: string }>();
  const id = params.id;

  const [listing, setListing] = useState<Listing | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchListing = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await fetch(
          `http://localhost:5000/api/listings/${id}`
        );

        if (!response.ok) {
          throw new Error("Listing not found.");
        }

        const data = await response.json();
        setListing(data);
      } catch (err) {
        setError(
          err instanceof Error ? err.message : "Something went wrong."
        );
      } finally {
        setLoading(false);
      }
    };

    if (id) {
      fetchListing();
    }
  }, [id]);

  if (loading) {
    return (
      <main className="flex min-h-[60vh] items-center justify-center">
        <p className="text-lg text-gray-500">Loading listing details...</p>
      </main>
    );
  }

  if (error || !listing) {
    return (
      <main className="flex min-h-[60vh] flex-col items-center justify-center px-4">
        <h2 className="text-2xl font-bold text-gray-800">
          Listing Not Found
        </h2>
        <p className="mt-2 text-gray-500">
          {error || "This listing is not available."}
        </p>
        <Link
          href="/listings"
          className="mt-6 rounded-lg bg-orange-500 px-6 py-3 font-medium text-white hover:bg-orange-600"
        >
          Browse Listings
        </Link>
      </main>
    );
  }

  return (
    <main className="mx-auto w-full max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <Link
        href="/listings"
        className="mb-8 inline-flex items-center gap-2 text-gray-600 hover:text-orange-500"
      >
        <ArrowLeft size={18} />
        Back to Listings
      </Link>

      <div className="grid gap-10 md:grid-cols-2">
        {/* Product Image */}
        <div className="relative h-87.5 overflow-hidden rounded-2xl bg-gray-100 sm:h-112.5">
          {listing.images?.[0] ? (
            <Image
              src={listing.images[0]}
              alt={listing.title}
              fill
              unoptimized
              className="object-cover"
              preload
            />
          ) : (
            <div className="flex h-full items-center justify-center text-gray-400">
              <Package size={60} />
            </div>
          )}
        </div>

        {/* Product Information */}
        <div className="flex flex-col">
          <span className="w-fit rounded-full bg-orange-100 px-4 py-1 text-sm font-medium capitalize text-orange-600">
            {listing.condition}
          </span>

          <h1 className="mt-4 text-3xl font-bold text-gray-900 sm:text-4xl">
            {listing.title}
          </h1>

          <p className="mt-4 text-3xl font-bold text-orange-500">
            ৳{listing.price.toLocaleString("en-BD")}
          </p>

          <div className="my-6 space-y-4 border-y border-gray-200 py-6">
            <div className="flex items-center gap-3 text-gray-600">
              <Tag size={20} className="text-orange-500" />
              <span>
                Category: <strong>{listing.category}</strong>
              </span>
            </div>

            <div className="flex items-center gap-3 text-gray-600">
              <Package size={20} className="text-orange-500" />
              <span>
                Condition:{" "}
                <strong className="capitalize">{listing.condition}</strong>
              </span>
            </div>

            <div className="flex items-center gap-3 text-gray-600">
              <MapPin size={20} className="text-orange-500" />
              <span>
                Location: <strong>{listing.location}</strong>
              </span>
            </div>
          </div>

          <h2 className="text-xl font-semibold text-gray-900">
            Description
          </h2>

          <p className="mt-3 leading-7 text-gray-600">
            {listing.description}
          </p>
        </div>
      </div>
    </main>
  );
}