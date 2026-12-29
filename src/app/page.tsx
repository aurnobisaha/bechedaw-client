
import Navbar from "../components/shared/Navbar";
import Hero from "../components/home/Hero";
import FeaturedListings from "../components/home/FeaturedListings";
import Categories from "../components/home/Categories";
import HowItWorks from "../components/home/HowItWorks";
export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <FeaturedListings />
        <Categories />
        <HowItWorks />
      </main>
    </>
  );
}
