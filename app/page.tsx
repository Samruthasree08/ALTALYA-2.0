"use client";
import { useEffect, useState } from "react";
import "@/components/home/home.css";
import HeroSection from "@/components/home/heroSection";
import Navbar from "@/components/layout/Navbar";
import WhyLearnAI from "@/components/home/WhyLearnAI";
import WorldTransformingSection from "@/components/home/WorldTransformingSection";
import WhyAltalyaSection from "@/components/home/WhyAltalyaSection";
import CoursesSection from "@/components/home/CoursesSection";
import TrainersSection from "@/components/home/TrainersSection";
import TestimonialsSection from "@/components/home/TestimonialsSection";
import FaqSection from "@/components/home/FaqSection";
import FinalCTA from "@/components/home/FinalCTA";
import QuizCTA from "@/components/quiz/QuizCTA";
import QuizPopup from "@/components/quiz/QuizPopup";
import QuizModal from "@/components/quiz/QuizModal";
import Footer from "@/components/layout/Footer";

export default function HomePage() {

  const [showQuiz, setShowQuiz] = useState(false);
  
  const [showPopup, setShowPopup] = useState(false);


  useEffect(() => {

    const timer = setTimeout(() => {

      const loggedIn = false;

      if (!loggedIn) {
        setShowPopup(true);
      }

    }, 30000);

    return () => clearTimeout(timer);

  }, []);

  return (
    <>
      <Navbar />
      <HeroSection />
      <WhyLearnAI />
      <WorldTransformingSection />
      <WhyAltalyaSection />
      <CoursesSection />
      <TrainersSection />
      <TestimonialsSection />
    {showPopup && (
      <QuizPopup
        onStart={() => {
          setShowPopup(false);
          setShowQuiz(true);
        }}
        onClose={() => setShowPopup(false)}
      />
    )}
    <QuizModal
  isOpen={showQuiz}
  onClose={() => setShowQuiz(false)}
/>
      <FaqSection />
      <FinalCTA />
      <Footer />
    </>
  );
}