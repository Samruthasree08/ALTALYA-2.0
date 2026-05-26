import "@/components/home/home.css";
import HeroSection from "@/components/home/heroSection";
import Navbar from "@/components/layout/Navbar";
import WhyLearnAI from "@/components/home/WhyLearnAI";
import WorldTransformingSection from "@/components/home/WorldTransformingSection";
import WhyAltalyaSection from "@/components/home/WhyAltalyaSection";
import CoursesSection from "@/components/home/CoursesSection";


export default function HomePage() {
  return (
    <>
      <Navbar />
      <HeroSection />
      <WhyLearnAI />
      <WorldTransformingSection />
      <WhyAltalyaSection />
      <CoursesSection />
    </>
  );
}