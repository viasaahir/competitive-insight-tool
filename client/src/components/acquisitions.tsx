import { useQuery } from "@tanstack/react-query";
import type { Partnership } from "@shared/schema";

const partnershipTypeColors: Record<string, string> = {
  "Strategic Partnership": "bg-[var(--pharma-purple-100)] text-[var(--pharma-purple-800)]",
  "Technology Integration": "bg-cyan-100 text-cyan-800",
  "AI Collaboration": "bg-emerald-100 text-emerald-800",
  "Quantum Computing": "bg-violet-100 text-violet-800",
};

const companyColors: Record<string, string> = {
  "Roche": "bg-red-500",
  "Bayer": "bg-green-600",
  "Sanofi": "bg-orange-500",
  "Johnson & Johnson": "bg-blue-600",
};

const defaultPartnerships = [
  {
    id: 1,
    pharmaCompany: "Roche",
    partner: "Caris Life Sciences",
    partnershipType: "Strategic Partnership",
    dealValue: "Undisclosed",
    description: "Genentech partnered with Caris Life Sciences to utilize Caris' AI-based platform for identifying novel cancer targets and developing antibody-drug conjugates (ADCs).",
    strategicRationale: "Leveraging large datasets and AI to identify nuanced patient cohorts for precision therapies, enhancing personalized medicine capabilities.",
    technologies: ["AI Platform", "Cancer Research", "Precision Medicine"]
  },
  {
    id: 2,
    pharmaCompany: "Bayer",
    partner: "Rad AI",
    partnershipType: "Technology Integration",
    dealValue: "$50M+",
    description: "Integrated Rad AI's generative AI solutions into its Calantic™ Digital Solutions platform, focusing on improving radiology workflows and imaging analysis.",
    strategicRationale: "Driving operational efficiency through AI-powered recruitment tools and biomarker-based cohort identification for clinical trials.",
    technologies: ["Generative AI", "Radiology", "Clinical Operations"]
  },
  {
    id: 3,
    pharmaCompany: "Sanofi",
    partner: "OpenAI & Formation Bio",
    partnershipType: "AI Collaboration",
    dealValue: "$100M+",
    description: "Introduced 'Muse' in collaboration with OpenAI and Formation Bio, an AI-powered tool designed to expedite and optimize patient recruitment strategies for clinical trials.",
    strategicRationale: "Leveraging advanced trial simulations and predictive analytics to optimize endpoint selection and feasibility. 'Muse' will be live in Q1 2025.",
    technologies: ["OpenAI GPT", "Clinical Trials", "Patient Recruitment", "Q1 2025 Launch"]
  },
  {
    id: 4,
    pharmaCompany: "Johnson & Johnson",
    partner: "Qubit Pharmaceuticals", 
    partnershipType: "Quantum Computing",
    dealValue: "$200M+",
    description: "Leveraging quantum computing capabilities for complex molecular simulations and drug discovery acceleration through computational platforms.",
    strategicRationale: "Disrupting drug discovery through strategic partnerships in quantum computing, generative AI, and computational platforms to solve complex molecular simulations more efficiently.",
    technologies: ["Quantum Computing", "Drug Discovery", "Molecular Simulation"]
  }
];

const getTechnologyColor = (tech: string) => {
  const colors: Record<string, string> = {
    "AI Platform": "bg-blue-100 text-blue-800",
    "Cancer Research": "bg-green-100 text-green-800", 
    "Precision Medicine": "bg-purple-100 text-purple-800",
    "Generative AI": "bg-blue-100 text-blue-800",
    "Radiology": "bg-orange-100 text-orange-800",
    "Clinical Operations": "bg-purple-100 text-purple-800",
    "OpenAI GPT": "bg-green-100 text-green-800",
    "Clinical Trials": "bg-blue-100 text-blue-800",
    "Patient Recruitment": "bg-purple-100 text-purple-800",
    "Q1 2025 Launch": "bg-yellow-100 text-yellow-800",
    "Quantum Computing": "bg-indigo-100 text-indigo-800",
    "Drug Discovery": "bg-red-100 text-red-800",
    "Molecular Simulation": "bg-green-100 text-green-800",
  };
  return colors[tech] || "bg-gray-100 text-gray-800";
};

function AcquisitionCard({ partnership }: { partnership: Partnership }) {
  const companyColor = companyColors[partnership.pharmaCompany] || "bg-gray-500";
  const typeColor = partnershipTypeColors[partnership.partnershipType] || "bg-gray-100 text-gray-800";
  
  return (
    <div className="bg-white rounded-2xl shadow-lg p-8 interactive-hover">
      <div className="flex items-start justify-between mb-6">
        <div className="flex items-center">
          <div className={`w-16 h-16 ${companyColor} rounded-xl mr-4 flex items-center justify-center`}>
            <span className="text-white font-bold text-xl">
              {partnership.pharmaCompany === "Johnson & Johnson" ? "J&J" : partnership.pharmaCompany.charAt(0)}
            </span>
          </div>
          <div>
            <h3 className="text-2xl font-bold text-gray-900">{partnership.pharmaCompany}</h3>
            <p className="text-gray-600">Partnership with {partnership.partner}</p>
          </div>
        </div>
        <div className="text-right">
          <div className={`${typeColor} px-3 py-1 rounded-full text-sm font-medium`}>
            {partnership.partnershipType}
          </div>
          {partnership.dealValue && (
            <p className="text-gray-500 text-sm mt-1">Deal Value: {partnership.dealValue}</p>
          )}
        </div>
      </div>
      <div className="grid md:grid-cols-2 gap-6">
        <div>
          <h4 className="font-bold text-[var(--pharma-purple-900)] mb-2">Partnership Details</h4>
          <p className="text-gray-700">{partnership.description}</p>
        </div>
        <div>
          <h4 className="font-bold text-[var(--pharma-purple-900)] mb-2">Strategic Rationale</h4>
          <p className="text-gray-700">{partnership.strategicRationale}</p>
        </div>
      </div>
      <div className="mt-4 flex flex-wrap gap-2">
        {partnership.technologies?.map((tech, index) => (
          <span key={index} className={`${getTechnologyColor(tech)} px-2 py-1 rounded text-sm`}>
            {tech}
          </span>
        ))}
      </div>
    </div>
  );
}

export default function Acquisitions() {
  const { data: partnerships, isLoading } = useQuery<Partnership[]>({
    queryKey: ["/api/partnerships"],
  });

  // Use default data if API data is not available
  const displayPartnerships = partnerships?.length ? partnerships : defaultPartnerships;

  if (isLoading) {
    return (
      <section id="acquisitions" className="section-padding bg-gray-50">
        <div className="max-w-6xl mx-auto">
          <div className="animate-pulse">
            <div className="h-8 bg-gray-300 rounded w-3/4 mb-4"></div>
            <div className="h-6 bg-gray-300 rounded w-1/2 mb-16"></div>
            <div className="space-y-8">
              {[...Array(4)].map((_, i) => (
                <div key={i} className="bg-white rounded-2xl h-64"></div>
              ))}
            </div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section id="acquisitions" className="section-padding bg-gray-50">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl font-bold text-[var(--pharma-purple-900)] mb-4">
          Q4 Digital Acquisitions and Partnerships from Big Cap Pharma Competitors
        </h2>
        <p className="text-xl text-gray-600 mb-16">
          Strategic partnerships and acquisitions driving digital transformation across the pharmaceutical industry
        </p>

        <div className="space-y-8">
          {displayPartnerships.map((partnership) => (
            <AcquisitionCard key={partnership.id} partnership={partnership} />
          ))}
        </div>
      </div>
    </section>
  );
}
