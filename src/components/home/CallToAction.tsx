
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function CallToAction() {
  return (
    <section className="bg-orange-600 px-6 py-20 text-center text-white">
      <div className="mx-auto max-w-3xl">
        <h2 className="text-3xl font-bold md:text-4xl">
          Ready to Give Your Items a New Life?
        </h2>

        <p className="mt-4 text-lg text-orange-50">
          Join our community and discover great deals on pre-loved products.
        </p>

        <div className="mt-8 flex flex-col justify-center gap-4 sm:flex-row">
          <Link
            href="/become-seller"
            className="inline-flex items-center justify-center gap-2 rounded-lg bg-white px-6 py-3 font-semibold text-orange-600 transition hover:bg-orange-50"
          >
            Start Selling
            <ArrowRight size={18} />
          </Link>

          <Link
            href="/listings"
            className="rounded-lg border border-white px-6 py-3 font-semibold transition hover:bg-orange-700"
          >
            Explore Listings
          </Link>
        </div>
      </div>
    </section>
  );
}
