import { Hero } from "@/app/components/Hero";
import { OnePlace } from "@/app/components/OnePlace";
import { Features } from "@/app/components/Features";
import { Superpowers } from "@/app/components/Superpowers";
import { FeatureGrid } from "@/app/components/FeatureGrid";
import { FinalCTA } from "@/app/components/FinalCTA";
import { Footer } from "@/app/components/Footer";

export default function App() {
  return (
    <div className="min-h-screen bg-black">
      <Hero />
      <OnePlace />
      <Features />
      <Superpowers />
      <FeatureGrid />
      <FinalCTA />
      <Footer />
    </div>
  );
}
