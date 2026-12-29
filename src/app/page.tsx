
import Navbar from "../components/shared/Navbar";
import Hero from "../components/home/Hero";
import FeaturedListings from "../components/home/FeaturedListings";
export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <FeaturedListings />
      </main>
    </>
  );
}
