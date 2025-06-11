import { useQuery } from "@tanstack/react-query";
import { CheckCircle } from "lucide-react";
import type { TechGiant } from "@shared/schema";

const techCompanyIcons: Record<string, { gradient: string; icon: string }> = {
  "Google": { gradient: "from-blue-500 to-red-500", icon: "🔍" },
  "Microsoft": { gradient: "from-blue-600 to-cyan-500", icon: "🪟" },
  "AWS": { gradient: "from-orange-500 to-yellow-500", icon: "☁️" },
  "Apple": { gradient: "from-gray-700 to-slate-600", icon: "🍎" },
  "OpenAI": { gradient: "from-green-600 to-emerald-500", icon: "🧠" },
  "Snowflake": { gradient: "from-cyan-500 to-blue-600", icon: "❄️" },
  "Meta": { gradient: "from-blue-600 to-indigo-600", icon: "🌐" },
};

const defaultTechGiants = [
  {
    id: 1,
    name: "Google",
    description: "Advanced AI models for drug discovery and clinical trial optimization through DeepMind's protein folding predictions and quantum computing initiatives.",
    innovations: ["AlphaFold 3 protein structure prediction", "Quantum AI for molecular simulation"]
  },
  {
    id: 2,
    name: "AWS",
    description: "Cloud infrastructure solutions for pharmaceutical companies including HIPAA-compliant data storage, AI/ML services, and clinical trial management platforms.",
    innovations: ["HealthLake for clinical data", "SageMaker for drug discovery ML"]
  },
  {
    id: 3,
    name: "Microsoft",
    description: "Azure AI services and Microsoft 365 integration for pharmaceutical research collaboration, with specialized healthcare cloud solutions.",
    innovations: ["Azure Healthcare APIs", "OpenAI integration for research"]
  },
  {
    id: 4,
    name: "Snowflake",
    description: "Data cloud platform enabling pharmaceutical companies to unify clinical, genomic, and real-world evidence data for advanced analytics.",
    innovations: ["Healthcare data marketplace", "Real-world evidence analytics"]
  },
  {
    id: 5,
    name: "Apple",
    description: "HealthKit and ResearchKit frameworks for clinical trial patient engagement, wearable health monitoring, and digital biomarker collection.",
    innovations: ["HealthKit clinical integration", "Apple Watch health sensors"]
  },
  {
    id: 6,
    name: "OpenAI",
    description: "GPT models for clinical documentation, drug discovery literature analysis, and patient communication automation in pharmaceutical workflows.",
    innovations: ["GPT-4 for clinical analysis", "API integrations for pharma"]
  }
];

function TechGiantCard({ techGiant }: { techGiant: TechGiant }) {
  const config = techCompanyIcons[techGiant.name] || { gradient: "from-gray-500 to-gray-600", icon: "🏢" };
  
  return (
    <div className="bg-gradient-to-br from-blue-50 to-indigo-50 hover:from-blue-100 hover:to-indigo-100 rounded-2xl p-8 interactive-hover transition-all duration-300">
      <div className={`w-16 h-16 bg-gradient-to-r ${config.gradient} rounded-xl mb-6 flex items-center justify-center text-2xl`}>
        {config.icon}
      </div>
      <h3 className="text-2xl font-bold text-gray-900 mb-4">{techGiant.name}</h3>
      <p className="text-gray-600 mb-4">{techGiant.description}</p>
      <div className="space-y-2">
        {techGiant.innovations?.map((innovation, index) => (
          <div key={index} className="flex items-start text-sm text-blue-600">
            <CheckCircle size={16} className="mr-2 mt-0.5 flex-shrink-0" />
            <span>{innovation}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function TechGiants() {
  const { data: techGiants, isLoading } = useQuery<TechGiant[]>({
    queryKey: ["/api/tech-giants"],
  });

  // Use default data if API data is not available
  const displayTechGiants = techGiants?.length ? techGiants : defaultTechGiants;

  if (isLoading) {
    return (
      <section id="tech-giants" className="section-padding bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="animate-pulse">
            <div className="h-8 bg-gray-300 rounded w-3/4 mb-4"></div>
            <div className="h-6 bg-gray-300 rounded w-1/2 mb-16"></div>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {[...Array(6)].map((_, i) => (
                <div key={i} className="bg-gray-300 rounded-2xl h-64"></div>
              ))}
            </div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section id="tech-giants" className="section-padding bg-white">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl font-bold text-[var(--pharma-purple-900)] mb-4">Q4 News from the Tech Giants</h2>
        <p className="text-xl text-gray-600 mb-16">Key innovations and partnerships from major technology companies relevant to pharmaceutical industry</p>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {displayTechGiants.map((techGiant) => (
            <TechGiantCard key={techGiant.id} techGiant={techGiant} />
          ))}
        </div>
      </div>
    </section>
  );
}
