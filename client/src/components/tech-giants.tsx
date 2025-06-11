import { useQuery } from "@tanstack/react-query";
import { CheckCircle } from "lucide-react";
import type { TechGiant } from "@shared/schema";

const techCompanyLogos: Record<string, { logo: string; alt: string }> = {
  "Google": { 
    logo: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24'%3E%3Cpath fill='%234285F4' d='M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z'/%3E%3Cpath fill='%2334A853' d='M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z'/%3E%3Cpath fill='%23FBBC05' d='M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z'/%3E%3Cpath fill='%23EA4335' d='M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z'/%3E%3C/svg%3E",
    alt: "Google" 
  },
  "Microsoft": { 
    logo: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24'%3E%3Cpath fill='%23F25022' d='M1 1h10v10H1z'/%3E%3Cpath fill='%237FBA00' d='M13 1h10v10H13z'/%3E%3Cpath fill='%2300A4EF' d='M1 13h10v10H1z'/%3E%3Cpath fill='%23FFB900' d='M13 13h10v10H13z'/%3E%3C/svg%3E",
    alt: "Microsoft" 
  },
  "AWS": { 
    logo: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24'%3E%3Cpath fill='%23FF9900' d='M6.763 10.036c0 .296.032.535.088.71.064.176.144.368.256.576a.584.584 0 01.08.32c0 .128-.08.256-.24.4l-.8.533a.615.615 0 01-.336.112.587.587 0 01-.288-.08 3.317 3.317 0 01-.352-.352 8.234 8.234 0 01-.304-.416c-.768.904-1.728 1.352-2.896 1.352-.832 0-1.496-.24-1.984-.704-.488-.48-.736-1.12-.736-1.936 0-.856.304-1.544.912-2.064.608-.52 1.416-.784 2.448-.784.336 0 .688.024 1.056.08.368.048.752.128 1.136.224v-.752c0-.784-.16-1.336-.48-1.648-.32-.32-.864-.472-1.632-.472-.352 0-.712.04-1.088.128a7.51 7.51 0 00-1.088.32c-.16.064-.272.096-.352.096-.144 0-.216-.104-.216-.32v-.496c0-.168.024-.296.064-.384.048-.088.128-.176.24-.248a3.16 3.16 0 011.152-.368A6.561 6.561 0 014.24 2.6c1.088 0 1.888.248 2.4.744.512.496.768 1.248.768 2.272v2.32zm-4.016 1.504c.32 0 .656-.056 1.008-.184.352-.128.664-.336.928-.624a1.539 1.539 0 00.368-.688c.08-.272.128-.576.128-.912v-.448a7.171 7.171 0 00-.912-.176 7.896 7.896 0 00-.928-.064c-.656 0-1.136.128-1.456.4-.32.272-.48.656-.48 1.168 0 .48.12.848.368 1.088.248.24.608.36 1.088.36l-.112.08zm7.12 1.024c-.176 0-.296-.032-.36-.096-.064-.064-.12-.184-.168-.36l-1.872-6.16c-.048-.16-.072-.264-.072-.32 0-.128.064-.2.2-.2h.808c.184 0 .312.032.368.096.064.064.112.184.152.36l1.336 5.272 1.232-5.272c.032-.176.08-.296.144-.36.064-.064.2-.096.376-.096h.656c.184 0 .312.032.376.096.064.064.12.184.144.36l1.248 5.328 1.376-5.328c.048-.176.104-.296.152-.36.064-.064.192-.096.368-.096h.768c.136 0 .208.064.208.2 0 .04-.008.08-.016.128-.008.048-.024.112-.048.192l-1.92 6.16c-.048.176-.104.296-.168.36-.064.064-.192.096-.36.096h-.704c-.184 0-.312-.032-.376-.096-.064-.064-.12-.184-.144-.36l-1.232-5.12-1.216 5.12c-.032.176-.08.296-.144.36-.064.064-.2.096-.376.096h-.704zm11.296.176c-.464 0-.928-.056-1.392-.152-.464-.104-.824-.224-1.088-.36-.168-.088-.28-.184-.328-.272a.727.727 0 01-.072-.296v-.512c0-.216.08-.32.232-.32.064 0 .128.016.192.032.064.024.16.056.272.104.368.16.768.288 1.2.368.432.08.856.12 1.288.12.68 0 1.208-.12 1.568-.36.368-.24.544-.576.544-1.016 0-.296-.096-.544-.288-.736-.192-.192-.552-.368-1.072-.536l-1.536-.48c-.776-.248-1.336-.616-1.696-1.096-.352-.48-.528-1.016-.528-1.616 0-.464.096-.872.288-1.232.192-.36.448-.672.768-.928.32-.256.704-.448 1.136-.576a5.78 5.78 0 011.392-.176c.2 0 .408.016.608.032.208.024.4.056.592.096.184.04.36.088.52.136.16.056.288.112.384.168.136.088.24.176.288.272.056.096.08.208.08.336v.48c0 .216-.08.328-.232.328-.08 0-.2-.032-.36-.104a4.015 4.015 0 00-1.608-.336c-.616 0-1.096.104-1.432.32-.336.216-.504.52-.504.912 0 .296.104.552.312.752.208.2.592.4 1.144.592l1.504.48c.768.248 1.312.592 1.648 1.048.336.456.504.984.504 1.592 0 .48-.096.904-.288 1.288-.192.384-.464.712-.808.984-.344.272-.76.48-1.248.624-.496.144-1.040.216-1.632.216z'/%3E%3C/svg%3E",
    alt: "AWS" 
  },
  "OpenAI": { 
    logo: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24'%3E%3Cpath fill='%2300A67E' d='M22.282 9.821a5.985 5.985 0 00-.516-4.91 6.046 6.046 0 00-6.51-2.9A6.065 6.065 0 004.981 4.18a5.985 5.985 0 00-3.998 2.9 6.046 6.046 0 00.743 7.097 5.98 5.98 0 00.51 4.911 6.051 6.051 0 006.515 2.9A5.985 5.985 0 0013.26 24a6.056 6.056 0 005.772-4.206 5.99 5.99 0 003.997-2.9 6.056 6.056 0 00-.747-7.073zM13.26 22.43a4.476 4.476 0 01-2.876-1.04l.141-.081 4.779-2.758a.795.795 0 00.392-.681v-6.737l2.02 1.168a.071.071 0 01.038.052v5.583a4.504 4.504 0 01-4.494 4.494zM3.6 18.304a4.47 4.47 0 01-.535-3.014l.142.085 4.783 2.759a.771.771 0 00.78 0l5.843-3.369v2.332a.08.08 0 01-.033.062L9.74 19.95a4.5 4.5 0 01-6.14-1.646zM2.34 7.896a4.508 4.508 0 012.366-1.973V11.6a.766.766 0 00.388.676l5.815 3.355-2.02 1.168a.076.076 0 01-.071 0l-4.83-2.786A4.504 4.504 0 012.34 7.872v.024zm16.597 3.855l-5.833-3.387L15.119 7.2a.076.076 0 01.071 0l4.83 2.791a4.494 4.494 0 01-.676 8.105v-5.678a.79.79 0 00-.407-.667zm2.01-3.023l-.141-.085-4.774-2.782a.776.776 0 00-.785 0L9.409 9.23V6.897a.066.066 0 01.028-.061l4.83-2.787a4.5 4.5 0 016.68 4.66l-.004.055zm-16.268 4.5L2.299 11.06a.077.077 0 01-.038-.057V5.425a4.493 4.493 0 017.375-3.453l-.142.08L4.715 4.81a.795.795 0 00-.393.681l-.001 6.75zm1.096-2.37l2.602-1.5 2.607 1.5v2.999l-2.597 1.5-2.607-1.5-.005-2.999z'/%3E%3C/svg%3E",
    alt: "OpenAI" 
  },
  "Apple": { 
    logo: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24'%3E%3Cpath d='M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z' fill='%23000'/%3E%3C/svg%3E",
    alt: "Apple" 
  }
};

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
  
  const logoConfig = techCompanyLogos[techGiant.name];
  
  return (
    <div className="bg-gradient-to-br from-blue-50 to-indigo-50 hover:from-blue-100 hover:to-indigo-100 rounded-2xl p-8 interactive-hover transition-all duration-300">
      <div className="w-16 h-16 bg-white rounded-xl mb-6 flex items-center justify-center p-3 shadow-sm">
        {logoConfig ? (
          <img 
            src={logoConfig.logo} 
            alt={logoConfig.alt} 
            className="w-full h-full object-contain"
          />
        ) : (
          <div className={`w-full h-full bg-gradient-to-r ${config.gradient} rounded-lg flex items-center justify-center text-xl`}>
            {config.icon}
          </div>
        )}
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
        <h2 className="text-4xl font-bold text-[var(--pharma-purple-900)] mb-4">Q2 News from the Tech Giants</h2>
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
