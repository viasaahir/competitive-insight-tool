import { Circle, Dna, Box, Network, Cpu } from "lucide-react";

const outlookTimeframes = [
  {
    id: 1,
    timeframe: "Q1-Q2 2025",
    predictions: [
      "Launch of Sanofi's 'Muse' AI patient recruitment platform",
      "Increased adoption of generative AI in clinical documentation",
      "Major pharma companies announcing quantum computing partnerships"
    ],
    color: "text-blue-500"
  },
  {
    id: 2,
    timeframe: "Q3-Q4 2025", 
    predictions: [
      "First quantum-computed drug candidates entering clinical trials",
      "AI-powered personalized medicine becoming standard practice",
      "Real-world evidence integrated into regulatory submissions"
    ],
    color: "text-purple-500"
  },
  {
    id: 3,
    timeframe: "2026 & Beyond",
    predictions: [
      "Fully autonomous clinical trial operations",
      "Digital-first pharmaceutical companies emerge", 
      "AI-designed drugs from discovery to market in <5 years"
    ],
    color: "text-emerald-500"
  }
];

const emergingTrends = [
  {
    name: "Multimodal AI",
    description: "Combining text, image, and genomic data for comprehensive drug discovery",
    icon: <Dna size={24} />
  },
  {
    name: "Digital Twins",
    description: "Virtual patient models for personalized treatment simulation",
    icon: <Box size={24} />
  },
  {
    name: "Federated Learning",
    description: "Collaborative AI training while preserving patient privacy",
    icon: <Network size={24} />
  },
  {
    name: "Edge Computing",
    description: "Real-time processing for wearable devices and point-of-care diagnostics",
    icon: <Cpu size={24} />
  }
];

function OutlookCard({ timeframe }: { timeframe: typeof outlookTimeframes[0] }) {
  const bgGradient = 
    timeframe.timeframe.includes("Q1-Q2") ? "from-blue-50 to-indigo-50" :
    timeframe.timeframe.includes("Q3-Q4") ? "from-purple-50 to-pink-50" :
    "from-emerald-50 to-cyan-50";

  return (
    <div className={`bg-gradient-to-br ${bgGradient} rounded-2xl p-8`}>
      <h3 className="text-2xl font-bold text-[var(--pharma-purple-900)] mb-6">{timeframe.timeframe}</h3>
      <ul className="space-y-4">
        {timeframe.predictions.map((prediction, index) => (
          <li key={index} className="flex items-start">
            <Circle size={8} className={`${timeframe.color} mt-2 mr-3 flex-shrink-0`} fill="currentColor" />
            <span className="text-gray-700">{prediction}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

function EmergingTrendCard({ trend }: { trend: typeof emergingTrends[0] }) {
  return (
    <div className="text-center">
      <div className="w-16 h-16 bg-white/20 rounded-full mx-auto mb-4 flex items-center justify-center">
        {trend.icon}
      </div>
      <h4 className="font-bold mb-2">{trend.name}</h4>
      <p className="text-sm text-purple-100">{trend.description}</p>
    </div>
  );
}

export default function FutureOutlook() {
  return (
    <section id="outlook" className="section-padding bg-white">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl font-bold text-[var(--pharma-purple-900)] mb-4">Future Outlook</h2>
        <p className="text-xl text-gray-600 mb-16">Predictions and emerging trends for the next 12-18 months in digital pharma</p>

        <div className="grid md:grid-cols-3 gap-8 mb-16">
          {outlookTimeframes.map((timeframe) => (
            <OutlookCard key={timeframe.id} timeframe={timeframe} />
          ))}
        </div>

        {/* Emerging Technology Trends */}
        <div className="pharma-gradient rounded-3xl p-12 text-white">
          <h3 className="text-3xl font-bold mb-8 text-center">Emerging Technology Trends to Watch</h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {emergingTrends.map((trend, index) => (
              <EmergingTrendCard key={index} trend={trend} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
