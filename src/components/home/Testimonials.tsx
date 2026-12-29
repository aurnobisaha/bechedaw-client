
"use client";

import { useEffect, useState } from "react";
import { Star, MessageSquareQuote } from "lucide-react";

interface Testimonial {
  _id: string;
  reviewerName: string;
  comment: string;
  rating: number;
}

export default function Testimonials() {
  const [testimonials, setTestimonials] = useState<Testimonial[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function getTestimonials() {
      try {
        const response = await fetch(
          "http://localhost:5000/api/testimonials"
        );

        if (!response.ok) {
          throw new Error("Failed to load testimonials");
        }

        const data = await response.json();
        setTestimonials(data);
      } catch {
        setError("Could not load testimonials. Please try again later.");
      } finally {
        setLoading(false);
      }
    }

    getTestimonials();
  }, []);

  return (
    <section className="bg-white px-5 py-16">
      <div className="mx-auto max-w-7xl">

        <div className="mb-12 text-center">
          <p className="font-semibold text-orange-500">
            Customer Experiences
          </p>

          <h2 className="mt-2 text-3xl font-extrabold text-gray-900 md:text-4xl">
            What Our Community Says
          </h2>

          <p className="mx-auto mt-3 max-w-xl text-gray-600">
            Discover what buyers and sellers think about their
            BecheDaw experience.
          </p>
        </div>

        {loading ? (
          <div className="grid gap-6 md:grid-cols-3">
            {[1, 2, 3].map((item) => (
              <div
                key={item}
                className="animate-pulse rounded-xl border border-gray-200 p-6"
              >
                <div className="h-5 w-28 rounded bg-gray-200" />
                <div className="mt-5 h-4 w-full rounded bg-gray-200" />
                <div className="mt-3 h-4 w-3/4 rounded bg-gray-200" />
                <div className="mt-8 h-5 w-32 rounded bg-gray-200" />
              </div>
            ))}
          </div>
        ) : error ? (
          <p className="py-10 text-center text-red-500">{error}</p>
        ) : testimonials.length === 0 ? (
          <div className="py-12 text-center">
            <MessageSquareQuote
              size={45}
              className="mx-auto text-gray-400"
            />

            <h3 className="mt-4 text-xl font-bold text-gray-800">
              No Reviews Yet
            </h3>

            <p className="mt-2 text-gray-500">
              Customer testimonials will appear here when available.
            </p>
          </div>
        ) : (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {testimonials.map((testimonial) => (
              <div
                key={testimonial._id}
                className="rounded-xl border border-gray-200 bg-orange-50 p-6 transition hover:-translate-y-1 hover:shadow-lg"
              >
                <div className="flex gap-1">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <Star
                      key={star}
                      size={18}
                      className={
                        star <= testimonial.rating
                          ? "fill-orange-400 text-orange-400"
                          : "text-gray-300"
                      }
                    />
                  ))}
                </div>

                <p className="mt-5 leading-7 text-gray-600">
                 &ldquo;{testimonial.comment}&rdquo;
                </p>

                <div className="mt-6 border-t border-gray-200 pt-4">
                  <h3 className="font-bold text-gray-900">
                    {testimonial.reviewerName}
                  </h3>

                  <p className="mt-1 text-sm text-orange-500">
                    Verified Customer
                  </p>
                </div>
              </div>
            ))}
          </div>
        )}

      </div>
    </section>
  );
}
