
import Link from "next/link";
import {
  Users,
  ShieldCheck,
  Heart,
  Recycle,
  ArrowRight,
} from "lucide-react";

const values = [
  {
    icon: Users,
    title: "Community First",
    description:
      "We connect people in local communities and make buying and selling easier.",
  },
  {
    icon: ShieldCheck,
    title: "Trust and Safety",
    description:
      "We aim to create a trusted marketplace through seller verification and listing moderation.",
  },
  {
    icon: Heart,
    title: "Affordable Shopping",
    description:
      "We help people find useful products at affordable prices.",
  },
  {
    icon: Recycle,
    title: "Sustainable Living",
    description:
      "Giving pre-loved products a new life helps reduce waste and supports reuse.",
  },
];

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-white">
      {/* Hero */}
      <section className="bg-orange-50 px-4 py-20 text-center">
        <div className="mx-auto max-w-4xl">
          <p className="font-semibold text-orange-500">
            ABOUT BECHEDAW
          </p>

          <h1 className="mt-4 text-4xl font-bold leading-tight text-gray-900 sm:text-5xl">
            Making Buying and Selling
            <span className="text-orange-500"> Simple and Trusted</span>
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-gray-600">
            Bechedaw is a community marketplace where people can buy and
            sell pre-owned products, discover great deals, and give
            everyday items a new life.
          </p>

          <Link
            href="/listings"
            className="mt-8 inline-flex items-center gap-2 rounded-lg bg-orange-500 px-6 py-3 font-semibold text-white transition hover:bg-orange-600"
          >
            Explore Listings
            <ArrowRight size={18} />
          </Link>
        </div>
      </section>

      {/* Our Story */}
      <section className="mx-auto grid max-w-7xl gap-10 px-4 py-20 md:grid-cols-2 md:items-center">
        <div>
          <p className="font-semibold text-orange-500">OUR STORY</p>

          <h2 className="mt-3 text-3xl font-bold text-gray-900">
            A Better Way to Buy and Sell
          </h2>

          <p className="mt-5 leading-8 text-gray-600">
            We believe that products deserve more than one life. Many
            useful items remain unused while someone else is looking
            for exactly those products.
          </p>

          <p className="mt-4 leading-8 text-gray-600">
            Bechedaw brings buyers and sellers together in one convenient
            platform. Our goal is to make the buying and selling
            experience simple, accessible, and community-friendly.
          </p>
        </div>

        <div className="rounded-2xl bg-orange-50 p-10 text-center">
          <Recycle className="mx-auto text-orange-500" size={70} />

          <h3 className="mt-6 text-2xl font-bold text-gray-900">
            Give Pre-Loved Items a New Life
          </h3>

          <p className="mt-3 leading-7 text-gray-600">
            Buy smart, sell easily, and support a more sustainable
            community.
          </p>
        </div>
      </section>

      {/* Mission and Vision */}
      <section className="bg-gray-50 px-4 py-20">
        <div className="mx-auto grid max-w-7xl gap-8 md:grid-cols-2">
          <div className="rounded-2xl bg-white p-8 shadow-sm">
            <h2 className="text-2xl font-bold text-orange-500">
              Our Mission
            </h2>

            <p className="mt-4 leading-8 text-gray-600">
              To make buying and selling pre-owned products easy,
              affordable, and accessible while building a trusted
              community marketplace.
            </p>
          </div>

          <div className="rounded-2xl bg-white p-8 shadow-sm">
            <h2 className="text-2xl font-bold text-orange-500">
              Our Vision
            </h2>

            <p className="mt-4 leading-8 text-gray-600">
              To build a community where people can exchange useful
              products, reduce waste, and create more value from
              everyday items.
            </p>
          </div>
        </div>
      </section>

      {/* Our Values */}
      <section className="mx-auto max-w-7xl px-4 py-20">
        <div className="text-center">
          <p className="font-semibold text-orange-500">WHAT WE BELIEVE</p>

          <h2 className="mt-3 text-3xl font-bold text-gray-900">
            Our Core Values
          </h2>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {values.map((value) => {
            const Icon = value.icon;

            return (
              <div
                key={value.title}
                className="rounded-xl border border-gray-200 bg-white p-6 transition hover:-translate-y-1 hover:shadow-md"
              >
                <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-orange-100 text-orange-500">
                  <Icon size={28} />
                </div>

                <h3 className="mt-5 text-lg font-semibold text-gray-900">
                  {value.title}
                </h3>

                <p className="mt-3 text-sm leading-7 text-gray-600">
                  {value.description}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* CTA */}
      <section className="bg-orange-500 px-4 py-16 text-center">
        <h2 className="text-3xl font-bold text-white">
          Become Part of Our Community
        </h2>

        <p className="mx-auto mt-4 max-w-xl leading-7 text-orange-50">
          Discover great products or start selling your unused items
          today.
        </p>

        <Link
          href="/listings"
          className="mt-8 inline-flex items-center gap-2 rounded-lg bg-white px-6 py-3 font-semibold text-orange-600 transition hover:bg-orange-50"
        >
          Explore Marketplace
          <ArrowRight size={18} />
        </Link>
      </section>
    </main>
  );
}
