import { useEffect, useState } from "react";
import { ChevronUp } from "lucide-react";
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
import DigitalIPNews from "@/components/digital-ip-news";

export default function Dashboard() {
  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    // Set page title
    document.title = "Q2 2025 Competitive Market Intelligence: Digital Pharma Landscape";

    // Show/hide scroll to top button based on scroll position
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 400);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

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
        <DigitalIPNews />
      </main>

      {/* Scroll to Top Button */}
      {showScrollTop && (
        <button
          onClick={scrollToTop}
          className="fixed bottom-20 right-6 z-40 bg-[var(--pharma-purple-900)] hover:bg-[var(--pharma-purple-800)] text-white p-3 rounded-full shadow-lg transition-all duration-300 hover:scale-110"
          aria-label="Scroll to top"
        >
          <ChevronUp className="w-5 h-5" />
        </button>
      )}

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
