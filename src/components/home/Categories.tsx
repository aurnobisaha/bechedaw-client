
import Image from "next/image";
import Link from "next/link";
import {
  Smartphone,
  Armchair,
  Car,
  BookOpen,
  Shirt,
  Refrigerator,
} from "lucide-react";

const categories = [
  {
    name: "Electronics",
    icon: Smartphone,
    image:
      "https://images.unsplash.com/photo-1498049794561-7780e7231661?w=600&q=85",
  },
  {
    name: "Furniture",
    icon: Armchair,
    image:
      "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=600&q=85",
  },
  {
    name: "Vehicles",
    icon: Car,
    image:
      "https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?w=600&q=85",
  },
  {
    name: "Books",
    icon: BookOpen,
    image:
      "https://images.unsplash.com/photo-1507842217343-583bb7270b66?w=600&q=85",
  },
  {
    name: "Fashion",
    icon: Shirt,
    image:
      "https://images.unsplash.com/photo-1483985988355-763728e1935b?w=600&q=85",
  },
  {
    name: "Home Appliances",
    icon: Refrigerator,
    image:
      "https://images.unsplash.com/photo-1556911220-e15b29be8c8f?w=600&q=85",
  },
];

export default function Categories() {
  return (
    <section className="bg-orange-50 px-5 py-16">
      <div className="mx-auto max-w-7xl">
        <div className="mb-10 text-center">
          <p className="font-semibold text-orange-500">
            Explore Our Marketplace
          </p>

          <h2 className="mt-2 text-3xl font-extrabold text-gray-900 md:text-4xl">
            Popular Categories
          </h2>

          <p className="mx-auto mt-3 max-w-xl text-gray-600">
            Find what you need from our wide range of product categories.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-5 md:grid-cols-3 lg:grid-cols-6">
          {categories.map((category) => {
            const Icon = category.icon;

            return (
              <Link
                key={category.name}
                href={`/categories?category=${encodeURIComponent(category.name)}`}
                className="group overflow-hidden rounded-xl border border-gray-100 bg-white transition hover:-translate-y-1 hover:shadow-lg"
              >
                <div className="relative h-32 overflow-hidden">
                  <Image
                    src={category.image}
                    alt={category.name}
                    fill
                    unoptimized
                    className="object-cover transition duration-300 group-hover:scale-110"
                  />
                </div>

                <div className="flex items-center justify-center gap-2 p-4">
                  <Icon size={19} className="text-orange-500" />

                  <h3 className="text-sm font-bold text-gray-800">
                    {category.name}
                  </h3>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
