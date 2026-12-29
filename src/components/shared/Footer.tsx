
import Link from "next/link";
import { Mail, ShoppingBag } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-gray-950 px-6 py-14 text-gray-300">
      <div className="mx-auto grid max-w-7xl gap-10 sm:grid-cols-2 lg:grid-cols-4">
        {/* Brand */}
        <div>
          <Link
            href="/"
            className="flex items-center gap-2 text-2xl font-bold text-white"
          >
            <ShoppingBag className="text-orange-500" size={28} />
            Bechedaw
          </Link>

          <p className="mt-4 text-sm leading-7 text-gray-400">
            Give pre-loved items a new life. Buy and sell quality second-hand
            products within your community.
          </p>

          {/* Social Links */}
          <div className="mt-5 flex items-center gap-5">
            {/* Facebook */}
            <a
              href="https://www.facebook.com/"
              target="_blank"
              rel="noreferrer"
              aria-label="Facebook"
              className="transition hover:text-orange-500"
            >
              <svg
                viewBox="0 0 24 24"
                width="22"
                height="22"
                fill="currentColor"
                aria-hidden="true"
              >
                <path d="M13.5 21v-8.2h2.8l.4-3.2h-3.2V7.5c0-.9.3-1.5 1.6-1.5h1.7V3.1c-.3 0-1.4-.1-2.7-.1-2.7 0-4.5 1.6-4.5 4.6v2H6.7v3.2h2.9V21h3.9Z" />
              </svg>
            </a>

            {/* Instagram */}
            <a
              href="https://www.instagram.com/"
              target="_blank"
              rel="noreferrer"
              aria-label="Instagram"
              className="transition hover:text-orange-500"
            >
              <svg
                viewBox="0 0 24 24"
                width="22"
                height="22"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <rect x="3" y="3" width="18" height="18" rx="5" />
                <circle cx="12" cy="12" r="4" />
                <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
              </svg>
            </a>

            {/* New X Logo */}
            <a
              href="https://x.com/"
              target="_blank"
              rel="noreferrer"
              aria-label="X"
              className="transition hover:text-orange-500"
            >
              <svg
                viewBox="0 0 24 24"
                width="22"
                height="22"
                fill="currentColor"
                aria-hidden="true"
              >
                <path d="M18.9 2H22l-6.8 7.8L23.2 22h-6.3l-4.9-7.4L5.6 22H2.5l7.3-8.4L1.8 2h6.5l4.4 6.8L18.9 2Zm-1.1 18h1.7L7.3 3.9H5.5L17.8 20Z" />
              </svg>
            </a>
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="mb-5 text-lg font-semibold text-white">
            Quick Links
          </h3>

          <ul className="space-y-3 text-sm">
            <li>
              <Link href="/" className="hover:text-orange-500">Home</Link>
            </li>
            <li>
              <Link href="/listings" className="hover:text-orange-500">Browse Listings</Link>
            </li>
            <li>
              <Link href="/categories" className="hover:text-orange-500">Categories</Link>
            </li>
            <li>
              <Link href="/become-seller" className="hover:text-orange-500">Start Selling</Link>
            </li>
          </ul>
        </div>

        {/* Company */}
        <div>
          <h3 className="mb-5 text-lg font-semibold text-white">
            Company
          </h3>

          <ul className="space-y-3 text-sm">
            <li>
              <Link href="/about" className="hover:text-orange-500">About Us</Link>
            </li>
            <li>
              <Link href="/contact" className="hover:text-orange-500">Contact Us</Link>
            </li>
            <li>
              <Link href="/terms" className="hover:text-orange-500">Terms & Conditions</Link>
            </li>
          </ul>

          <div className="mt-5 flex items-center gap-2 text-sm">
            <Mail size={18} className="text-orange-500" />
            <Link href="/contact" className="hover:text-orange-500">
              Get in touch with us
            </Link>
          </div>
        </div>

        {/* Newsletter */}
        <div>
          <h3 className="mb-5 text-lg font-semibold text-white">
            Stay Updated
          </h3>

          <p className="mb-4 text-sm leading-6 text-gray-400">
            Subscribe to receive updates about our community and latest news.
          </p>

          <div className="flex gap-2">
            <input
              type="email"
              placeholder="Your email address"
              aria-label="Your email address"
              className="min-w-0 flex-1 rounded-lg border border-gray-700 bg-gray-900 px-3 py-2 text-sm text-white outline-none focus:border-orange-500"
            />

            <button
              type="button"
              className="rounded-lg bg-orange-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-orange-700"
            >
              Subscribe
            </button>
          </div>
        </div>
      </div>

      {/* Copyright */}
      <div className="mx-auto mt-12 max-w-7xl border-t border-gray-800 pt-6 text-center text-sm text-gray-500">
        © {new Date().getFullYear()} Bechedaw. All rights reserved.
      </div>
    </footer>
  );
}
