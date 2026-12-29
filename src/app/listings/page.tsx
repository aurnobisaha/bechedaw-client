import Navbar from "@/components/shared/Navbar";
import Footer from "@/components/shared/Footer";

export default function ListingsPage() {
  return (
    <>
      <Navbar />

      <main className="min-h-screen bg-gray-50 px-4 py-12">
        <div className="mx-auto max-w-7xl">
          <h1 className="text-3xl font-bold text-gray-900">
            Browse Listings
          </h1>

          <p className="mt-2 text-gray-600">
            Find the perfect pre-owned items from our community.
          </p>
        </div>
      </main>

      <Footer />
    </>
  );
}