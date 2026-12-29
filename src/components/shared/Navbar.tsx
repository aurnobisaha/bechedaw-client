
"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Menu,
  X,
  Search,
  ShoppingBag,
} from "lucide-react";

const navLinks = [
  { name: "Home", href: "/" },
  { name: "Browse Listings", href: "/listings" },
  { name: "Categories", href: "/categories" },
  { name: "About Us", href: "/about" },
  { name: "Contact", href: "/contact" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [search, setSearch] = useState("");

  const router = useRouter();

  function handleSearch(e: { preventDefault: () => void }) {
    e.preventDefault();

    if (search.trim()) {
      router.push(
        `/listings?search=${encodeURIComponent(search.trim())}`
      );
      setIsOpen(false);
    }
  }

  return (
    <header className="sticky top-0 z-50 border-b border-gray-200 bg-white">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4">

        {/* Logo */}
        <Link href="/" className="flex items-center gap-2">
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-orange-500 text-white">
            <ShoppingBag size={23} />
          </span>

          <span className="text-2xl font-extrabold text-gray-900">
            Beche<span className="text-orange-500">Daw</span>
          </span>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden items-center gap-7 lg:flex">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className="text-sm font-medium text-gray-600 transition hover:text-orange-500"
            >
              {link.name}
            </Link>
          ))}
        </div>

        {/* Desktop Search and Buttons */}
        <div className="hidden items-center gap-3 lg:flex">
          <form onSubmit={handleSearch} className="relative">
            <Search
              size={18}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
            />

            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search products..."
              className="w-48 rounded-full border border-gray-200 py-2 pl-10 pr-4 text-sm outline-none focus:border-orange-400"
            />
          </form>

          <Link
            href="/login"
            className="rounded-full border border-gray-200 px-5 py-2 text-sm font-semibold text-gray-700 transition hover:border-orange-500 hover:text-orange-500"
          >
            Login
          </Link>

          <Link
            href="/register"
            className="rounded-full bg-orange-500 px-5 py-2 text-sm font-semibold text-white transition hover:bg-orange-600"
          >
            Register
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="text-gray-700 lg:hidden"
          aria-label="Toggle menu"
        >
          {isOpen ? <X size={25} /> : <Menu size={25} />}
        </button>
      </nav>

      {/* Mobile Navigation */}
      {isOpen && (
        <div className="border-t border-gray-100 bg-white px-5 py-5 lg:hidden">
          <div className="flex flex-col gap-4">

            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className="text-sm font-medium text-gray-700 transition hover:text-orange-500"
              >
                {link.name}
              </Link>
            ))}

            <form onSubmit={handleSearch} className="relative">
              <Search
                size={18}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
              />

              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search products..."
                className="w-full rounded-full border border-gray-200 py-2 pl-10 pr-4 text-sm outline-none focus:border-orange-400"
              />
            </form>

            <div className="flex gap-3">
              <Link
                href="/login"
                onClick={() => setIsOpen(false)}
                className="flex-1 rounded-full border border-gray-200 py-2 text-center text-sm font-semibold"
              >
                Login
              </Link>

              <Link
                href="/register"
                onClick={() => setIsOpen(false)}
                className="flex-1 rounded-full bg-orange-500 py-2 text-center text-sm font-semibold text-white"
              >
                Register
              </Link>
            </div>

          </div>
        </div>
      )}
    </header>
  );
}
