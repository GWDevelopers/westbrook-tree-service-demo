import Navbar from "../../components/feature/Navbar";
import Footer from "../../components/feature/Footer";
import HeroSection from "./components/HeroSection";
import ServicesOverview from "./components/ServicesOverview";
import TrustStats from "./components/TrustStats";
import AboutPreview from "./components/AboutPreview";
import EmergencyCTA from "./components/EmergencyCTA";
import GallerySection from "./components/GallerySection";

export default function Home() {
  return (
    <div className="font-body">
      <Navbar />
      <main>
        <HeroSection />
        <TrustStats />
        <ServicesOverview />
        <AboutPreview />
        <GallerySection />
        <EmergencyCTA />
      </main>
      <Footer />
    </div>
  );
}