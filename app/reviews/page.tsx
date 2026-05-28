import ReviewsHero from "@/components/reviews/ReviewsHero";
import SuccessStats from "@/components/reviews/SuccessStats";
import TestimonialsSection from "@/components/reviews/TestimonialsSection";
import CareerOutcomes from "@/components/reviews/CareerOutcomes";
import ReviewsCTA from "@/components/reviews/ReviewsCTA";
import Footer from "@/components/layout/Footer";
export default function ReviewsPage() {
  return (
    <>
      <ReviewsHero />
      <SuccessStats />
      <TestimonialsSection />
      <CareerOutcomes />
      <ReviewsCTA />
      <Footer />
    </>
  );
}