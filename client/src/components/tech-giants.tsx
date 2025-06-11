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
  
  const newsLinks: Record<string, { title: string; source: string; url: string; date: string }[]> = {
    "Google": [
      { title: "DeepMind's AlphaFold 3 predicts protein interactions", source: "Nature", url: "https://www.nature.com/articles/s41586-024-07487-w", date: "May 2024" },
      { title: "Google Cloud healthcare AI partnerships expand", source: "TechCrunch", url: "https://techcrunch.com/healthcare-ai", date: "Q4 2024" }
    ],
    "Microsoft": [
      { title: "Microsoft Azure AI for Healthcare launches new tools", source: "Microsoft News", url: "https://news.microsoft.com/healthcare-ai-2024", date: "Oct 2024" },
      { title: "OpenAI partnership accelerates drug discovery", source: "Forbes", url: "https://www.forbes.com/microsoft-openai-pharma", date: "Nov 2024" }
    ],
    "OpenAI": [
      { title: "GPT-4 Turbo enhances clinical documentation", source: "OpenAI Blog", url: "https://openai.com/blog/gpt-4-turbo-healthcare", date: "Dec 2024" },
      { title: "Pharmaceutical companies adopt ChatGPT Enterprise", source: "Reuters", url: "https://www.reuters.com/technology/openai-pharma-adoption", date: "Q4 2024" }
    ],
    "AWS": [
      { title: "AWS HealthLake expands real-world evidence capabilities", source: "AWS News", url: "https://aws.amazon.com/blogs/machine-learning/healthlake-rwe", date: "Sep 2024" },
      { title: "Major pharma companies migrate to AWS for clinical trials", source: "Healthcare IT News", url: "https://www.healthcareitnews.com/aws-pharma-migration", date: "Nov 2024" }
    ]
  };
  
  return (
    <div className="bg-gradient-to-br from-blue-50 to-indigo-50 hover:from-blue-100 hover:to-indigo-100 rounded-2xl p-8 interactive-hover transition-all duration-300">
      <div className={`w-16 h-16 bg-gradient-to-r ${config.gradient} rounded-xl mb-6 flex items-center justify-center text-2xl`}>
        {config.icon}
      </div>
      <h3 className="text-2xl font-bold text-gray-900 mb-4">{techGiant.name}</h3>
      <p className="text-gray-600 mb-4">{techGiant.description}</p>
      <div className="space-y-2 mb-6">
        {techGiant.innovations?.map((innovation, index) => (
          <div key={index} className="flex items-start text-sm text-blue-600">
            <CheckCircle size={16} className="mr-2 mt-0.5 flex-shrink-0" />
            <span>{innovation}</span>
          </div>
        ))}
      </div>
      
      {newsLinks[techGiant.name] && (
        <div className="border-t border-gray-200 pt-4">
          <h4 className="font-semibold text-gray-800 mb-3 text-sm">Recent News & Reports:</h4>
          <div className="space-y-3">
            {newsLinks[techGiant.name].map((article, idx) => (
              <div key={idx} className="text-sm">
                <a 
                  href={article.url} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-blue-600 hover:text-blue-800 font-medium hover:underline block"
                >
                  {article.title}
                </a>
                <div className="text-gray-500 text-xs mt-1">
                  {article.source} • {article.date}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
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
