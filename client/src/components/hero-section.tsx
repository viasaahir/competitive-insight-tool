import { Circle } from "lucide-react";
import sanofiLogo from "@assets/sanofi_1749665625074.png";

const tableOfContents = [
  { label: "Digital Strategy & Operations' Note", id: "executive-summary" },
  { label: "2024 Digital Pharma Dynamics: A Competitor Roundup", id: "digital-transformation" },
  { label: "Digital Maturity Assessment", id: "maturity-assessment" },
  { label: "Q2 News from the Tech Giants", id: "tech-giants" },
  { label: "Q2 Digital Acquisitions and Partnerships from Big Cap Pharma Competitors", id: "acquisitions" },
  { label: "Strategic Recommendations", id: "recommendations" },
  { label: "Future Outlook", id: "outlook" },
  { label: "Keep in Touch with Digital IP and Patent News", id: "contact" },
];

export default function HeroSection() {
  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Gradient Background */}
      <div className="absolute inset-0 pharma-gradient"></div>
      
      {/* Flowing curves background */}
      <div className="absolute inset-0 opacity-30">
        <svg className="w-full h-full flowing-curves" viewBox="0 0 1200 800" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path 
            d="M0 400C200 200 400 600 600 400C800 200 1000 600 1200 400V800H0V400Z" 
            fill="url(#gradient1)" 
            opacity="0.3"
          />
          <path 
            d="M0 500C300 300 600 700 900 500C1000 400 1100 600 1200 500V800H0V500Z" 
            fill="url(#gradient2)" 
            opacity="0.2"
          />
          <defs>
            <linearGradient id="gradient1" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#EC4899"/>
              <stop offset="100%" stopColor="#8B5CF6"/>
            </linearGradient>
            <linearGradient id="gradient2" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#06B6D4"/>
              <stop offset="100%" stopColor="#3B82F6"/>
            </linearGradient>
          </defs>
        </svg>
      </div>

      <div className="relative z-10 text-center text-white px-6 max-w-6xl mx-auto">
        {/* Sanofi Logo */}
        <div className="mb-8">
          <img 
            src={sanofiLogo} 
            alt="Sanofi" 
            className="h-16 md:h-20 mx-auto object-contain"
          />
        </div>
        
        <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">
          Q2 2025 Competitive Market Intelligence:<br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-pink-300 to-cyan-300">
            Digital Pharma Landscape
          </span>
        </h1>
        <p className="text-xl md:text-2xl mb-12 text-gray-200 font-light">
          Holistic overview of Digital trends, spanning competitor collaborations, M&A and Tech providers
        </p>
        
        {/* Table of Contents */}
        <div className="glass-effect rounded-2xl p-8 max-w-2xl mx-auto mb-8">
          <h2 className="text-2xl font-semibold mb-6 text-left">Table of Contents</h2>
          <ul className="text-left space-y-3 text-gray-200">
            {tableOfContents.map((item, index) => (
              <li key={index} className="flex items-center">
                <Circle 
                  size={8} 
                  className={`mr-3 ${
                    index === 0 ? "text-cyan-300" :
                    index === 1 ? "text-pink-300" :
                    index === 2 ? "text-purple-300" :
                    index === 3 ? "text-blue-300" :
                    "text-emerald-300"
                  }`} 
                  fill="currentColor"
                />
                <button 
                  onClick={() => {
                    const element = document.getElementById(item.id);
                    element?.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="hover:text-white transition-colors cursor-pointer text-left"
                >
                  {item.label}
                </button>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
