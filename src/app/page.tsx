import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import AboutSection from "@/components/AboutSection";
import RollingMenuCards from "@/components/RollingMenu";
import GallerySection from "@/components/GallerySection";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <section className="min-h-fit md:min-h-screen py-10 md:py-20 flex flex-col">
      <Navbar />
      <HeroSection />
      <AboutSection />
      <RollingMenuCards />
      <GallerySection />
      <Footer />
    </section>
  );
}