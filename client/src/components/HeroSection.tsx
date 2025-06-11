import { tableOfContents } from "@/lib/data";

export default function HeroSection() {
  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-purple-900 via-purple-700 to-purple-600"></div>
      
      {/* Flowing curves background */}
      <div className="absolute inset-0">
        <svg className="w-full h-full" viewBox="0 0 1200 800" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M0 400C200 200 400 600 600 400C800 200 1000 600 1200 400V800H0V400Z" fill="url(#gradient1)" opacity="0.3"/>
          <path d="M0 500C300 300 600 700 900 500C1000 400 1100 600 1200 500V800H0V500Z" fill="url(#gradient2)" opacity="0.2"/>
          <defs>
            <linearGradient id="gradient1" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" style={{stopColor:"#EC4899"}}/>
              <stop offset="100%" style={{stopColor:"#8B5CF6"}}/>
            </linearGradient>
            <linearGradient id="gradient2" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" style={{stopColor:"#06B6D4"}}/>
              <stop offset="100%" style={{stopColor:"#3B82F6"}}/>
            </linearGradient>
          </defs>
        </svg>
      </div>

      <div className="relative z-10 text-center text-white px-6 max-w-6xl mx-auto">
        <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">
          Q2 2025 Competitive Market Intelligence:<br/>
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-pink-300 to-cyan-300">
            Digital Pharma Landscape
          </span>
        </h1>
        <p className="text-xl md:text-2xl mb-12 text-gray-200 font-light">
          Holistic overview of Digital trends, spanning competitor collaborations, M&A and Tech providers
        </p>
        
        {/* Table of Contents */}
        <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 max-w-2xl mx-auto">
          <h2 className="text-2xl font-semibold mb-6 text-left">Q4 Digital Pharma Newsletter - Table of Contents</h2>
          <ul className="text-left space-y-3 text-gray-200">
            {tableOfContents.map((item, index) => (
              <li key={index} className="flex items-center">
                <div className={`w-2 h-2 rounded-full mr-3 ${
                  index % 5 === 0 ? 'bg-cyan-300' :
                  index % 5 === 1 ? 'bg-pink-300' :
                  index % 5 === 2 ? 'bg-purple-300' :
                  index % 5 === 3 ? 'bg-blue-300' : 'bg-emerald-300'
                }`}></div>
                {item}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
