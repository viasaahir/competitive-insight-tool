import { Circle } from "lucide-react";
import sanofiLogo from "@assets/logo_1749659795012.png";

export default function ExecutiveSummary() {
  return (
    <section id="executive-summary" className="section-padding bg-[var(--pharma-purple-900)] text-white">
      <div className="max-w-6xl mx-auto">
        <div className="flex items-center mb-12">
          <div className="w-12 h-1 bg-white mr-8"></div>
          <h2 className="text-4xl font-bold">A Note from Digital Strategy & Operations</h2>
        </div>
        
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            {/* Progressive dots visualization */}
            <div className="flex items-center mb-8">
              <div className="flex space-x-2 mr-6">
                {[...Array(7)].map((_, index) => (
                  <Circle
                    key={index}
                    size={index === 6 ? 16 : 12}
                    className={`${
                      index < 3 ? "text-gray-400" :
                      index < 6 ? "text-purple-400" :
                      "text-purple-300 border-2 border-white"
                    }`}
                    fill="currentColor"
                  />
                ))}
              </div>
              <div className="flex-shrink-0">
                <img 
                  src={sanofiLogo} 
                  alt="Sanofi" 
                  className="h-20 w-auto"
                />
              </div>
            </div>
          </div>
          
          <div className="space-y-6">
            <p className="text-lg leading-relaxed">
              In 2024, more than ever, pharma giants have harnessed AI and digital technologies to optimize clinical trials, streamline drug discovery, and enhance patient care.
            </p>
            <p className="text-lg leading-relaxed">
              The race for digital innovation is defining the industry's future, with leaders embracing AI to stay ahead of the curve. Tech giants are releasing new AI products and updates every day, pushing the boundaries of what's possible.
            </p>
            <p className="text-lg leading-relaxed">
              Sanofi has publicly announced its ambition to be "the first pharma company powered by artificial intelligence at scale." With this bold vision, our intent in this newsletter is to kick off 2025 by providing you with a roundup of digital trends to inspire each and every one of you with a wealth of insights, ideas and innovations to explore!
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
