import CommunityHero from "@/components/community/CommunityHero";
import AlumniNetwork from "@/components/community/AlumniNetwork";
import ReferralSection from "@/components/community/ReferralSection";
import MentorSection from "@/components/community/MentorSection";
import GrowthJourney from "@/components/community/GrowthJourney";
import FinalCTA from "@/components/community/FinalCTA";
import Footer from "@/components/layout/Footer";
export default function CommunityPage() {
  return (
    <>
      <CommunityHero />
      <AlumniNetwork />
      <ReferralSection />
      <MentorSection />
      <GrowthJourney />
      <FinalCTA />
      <Footer />
    </>
  );
}