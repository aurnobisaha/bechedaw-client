
import Navbar from "../components/shared/Navbar";
import Hero from "../components/home/Hero";
import FeaturedListings from "../components/home/FeaturedListings";
import Categories from "../components/home/Categories";
import HowItWorks from "../components/home/HowItWorks";
import WhyChooseUs from "../components/home/WhyChooseUs";
import Testimonials from "../components/home/Testimonials";
import CallToAction from "../components/home/CallToAction";
import Footer from "../components/shared/Footer";
export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <FeaturedListings />
        <Categories />
        <HowItWorks />
        <WhyChooseUs />
        <Testimonials />
        <CallToAction />
      </main>
        <Footer />
    </>
  );
}
