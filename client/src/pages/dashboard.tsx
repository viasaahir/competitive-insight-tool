import { useEffect } from "react";
import NavigationMenu from "@/components/navigation-menu";
import HeroSection from "@/components/hero-section";
import AISummaryBar from "@/components/ai-summary-bar";
import ExecutiveSummary from "@/components/executive-summary";
import DigitalTransformation from "@/components/digital-transformation";
import MaturityAssessment from "@/components/maturity-assessment";
import TechGiants from "@/components/tech-giants";
import Acquisitions from "@/components/acquisitions";
import Recommendations from "@/components/recommendations";
import FutureOutlook from "@/components/future-outlook";
import ContactSection from "@/components/contact-section";

export default function Dashboard() {
  useEffect(() => {
    // Set page title
    document.title = "Q2 2025 Competitive Market Intelligence: Digital Pharma Landscape";
  }, []);

  return (
    <div className="min-h-screen bg-gray-50">
      <NavigationMenu />
      
      <main>
        <HeroSection />
        <AISummaryBar />
        <ExecutiveSummary />
        <DigitalTransformation />
        <MaturityAssessment />
        <TechGiants />
        <Acquisitions />
        <Recommendations />
        <FutureOutlook />
        <ContactSection />
      </main>

      {/* Footer */}
      <footer className="bg-[var(--pharma-purple-900)] text-white py-12">
        <div className="max-w-6xl mx-auto px-6 text-center">
          <p className="text-purple-200 mb-4">© 2025 Sanofi Digital Strategy & Operations. All rights reserved.</p>
          <p className="text-sm text-purple-300">Version 2.1 | Last Updated: January 2025 | Next Update: April 2025</p>
        </div>
      </footer>
    </div>
  );
}
