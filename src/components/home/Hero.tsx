
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ShoppingBag } from "lucide-react";

export default function Hero() {
  return (
    <section className="bg-orange-50">
      <div className="mx-auto grid max-w-7xl items-center gap-10 px-5 py-16 md:grid-cols-2 md:py-24">

        {/* Hero Content */}
        <div>
          <span className="mb-5 inline-flex items-center gap-2 rounded-full bg-orange-100 px-4 py-2 text-sm font-semibold text-orange-600">
            <ShoppingBag size={17} />
            Buy Smart, Sell Easy
          </span>

          <h1 className="text-4xl font-extrabold leading-tight text-gray-900 md:text-5xl lg:text-6xl">
            Give Pre-Loved Items a{" "}
            <span className="text-orange-500">New Life!</span>
          </h1>

          <p className="mt-6 max-w-lg text-base leading-7 text-gray-600">
            Discover great deals on pre-owned products or turn your unused
            items into cash. Join the BecheDaw community and make buying
            and selling simple.
          </p>

          <div className="mt-8 flex flex-wrap gap-4">
            <Link
              href="/become-seller"
              className="inline-flex items-center gap-2 rounded-lg bg-orange-500 px-6 py-3 font-semibold text-white transition hover:bg-orange-600"
            >
              Start Selling
              <ArrowRight size={18} />
            </Link>

            <Link
              href="/listings"
              className="rounded-lg border border-orange-500 px-6 py-3 font-semibold text-orange-600 transition hover:bg-orange-100"
            >
              Explore Listings
            </Link>
          </div>
        </div>

        {/* Hero Image */}
        <div className="relative">
          <Image
            src="https://images.unsplash.com/photo-1490312278390-ab64016e0aa9?w=1000&q=85"
            alt="Pre-owned products marketplace"
            width={700}
            height={550}
            preload
            unoptimized
           className="h-87.5 w-full rounded-2xl object-cover shadow-lg md:h-112.5"
          />
        </div>

      </div>
    </section>
  );
}
