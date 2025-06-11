import NavigationMenu from "@/components/NavigationMenu";
import HeroSection from "@/components/HeroSection";
import ExecutiveSummary from "@/components/ExecutiveSummary";
import DigitalTransformation from "@/components/DigitalTransformation";
import MaturityAssessment from "@/components/MaturityAssessment";
import TechGiants from "@/components/TechGiants";
import Acquisitions from "@/components/Acquisitions";
import Recommendations from "@/components/Recommendations";
import FutureOutlook from "@/components/FutureOutlook";
import ContactResources from "@/components/ContactResources";

export default function PharmaReport() {
  return (
    <div className="min-h-screen bg-gray-50">
      <NavigationMenu />
      
      <main>
        <HeroSection />
        <ExecutiveSummary />
        <DigitalTransformation />
        <MaturityAssessment />
        <TechGiants />
        <Acquisitions />
        <Recommendations />
        <FutureOutlook />
        <ContactResources />
      </main>
      
      <footer className="bg-pharma-purple-900 text-white py-12">
        <div className="max-w-6xl mx-auto px-6 text-center">
          <p className="text-purple-200 mb-4">© 2025 Sanofi Digital Strategy & Operations. All rights reserved.</p>
          <p className="text-sm text-purple-300">Version 2.1 | Last Updated: January 2025 | Next Update: April 2025</p>
        </div>
      </footer>
    </div>
  );
}
