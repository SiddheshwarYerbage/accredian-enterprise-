import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import DomainGrid from "@/components/DomainGrid";
import Stats from "@/components/Stats";
import Edge from "@/components/Edge";
import Segmentation from "@/components/Segmentation";
import SkillEnhancement from "@/components/SkillEnhancement";
import CATFramework from "@/components/CATFramework";
import DeliverResults from "@/components/DeliverResults";
import FAQs from "@/components/FAQs";
import Testimonials from "@/components/Testimonials";
import LeadFormModal from "@/components/LeadFormModal";
import Footer from "@/components/Footer";

export const metadata = {
  title: "Accredian Enterprise – Home",
  description: "Premium enterprise solutions platform",
};

export default function HomePage() {
  return (
    <>
      <Navbar />
      <LeadFormModal />
      <main className="flex flex-col bg-white min-h-screen pt-20 overflow-x-hidden font-sans">
        <Hero />
        <Stats />
        <Edge />
        <DomainGrid />
        <Segmentation />
        <SkillEnhancement />
        <CATFramework />
        <DeliverResults />
        <FAQs />
        <Testimonials />
      </main>
      <Footer />
    </>
  );
}
