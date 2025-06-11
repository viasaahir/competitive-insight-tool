import { useQuery } from "@tanstack/react-query";
import type { Partnership } from "@shared/schema";

const partnershipTypeColors: Record<string, string> = {
  "Strategic Partnership": "bg-[var(--pharma-purple-100)] text-[var(--pharma-purple-800)]",
  "Technology Integration": "bg-cyan-100 text-cyan-800",
  "AI Collaboration": "bg-emerald-100 text-emerald-800",
  "Quantum Computing": "bg-violet-100 text-violet-800",
};

const companyLogos: Record<string, { logo: string; alt: string }> = {
  "Roche": { 
    logo: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24'%3E%3Cpath fill='%23FF0000' d='M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z'/%3E%3C/svg%3E",
    alt: "Roche" 
  },
  "Bayer": { 
    logo: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24'%3E%3Ccircle cx='12' cy='12' r='10' fill='%2300A651'/%3E%3Cpath fill='white' d='M7 8h2v8H7zm4-2h2v12h-2zm4 4h2v8h-2z'/%3E%3C/svg%3E",
    alt: "Bayer" 
  },
  "Sanofi": { 
    logo: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24'%3E%3Ccircle cx='12' cy='12' r='10' fill='%23FF6600'/%3E%3Cpath fill='white' d='M8 8h8v2H8zm0 4h6v2H8zm0 4h4v2H8z'/%3E%3C/svg%3E",
    alt: "Sanofi" 
  },
  "Johnson & Johnson": { 
    logo: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24'%3E%3Crect width='24' height='24' fill='%230073E6'/%3E%3Cpath fill='white' d='M4 6h16v2H4zm0 5h12v2H4zm0 5h8v2H4z'/%3E%3C/svg%3E",
    alt: "Johnson & Johnson" 
  },
  "Caris Life Sciences": {
    logo: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24'%3E%3Ccircle cx='12' cy='12' r='10' fill='%234A90E2'/%3E%3Cpath fill='white' d='M7 7h10v10H7z'/%3E%3C/svg%3E",
    alt: "Caris Life Sciences"
  },
  "Rad AI": {
    logo: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24'%3E%3Ccircle cx='12' cy='12' r='10' fill='%236B46C1'/%3E%3Cpath fill='white' d='M8 8h8v8H8z'/%3E%3C/svg%3E",
    alt: "Rad AI"
  },
  "OpenAI": {
    logo: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24'%3E%3Cpath fill='%2300A67E' d='M22.282 9.821a5.985 5.985 0 00-.516-4.91 6.046 6.046 0 00-6.51-2.9A6.065 6.065 0 004.981 4.18a5.985 5.985 0 00-3.998 2.9 6.046 6.046 0 00.743 7.097 5.98 5.98 0 00.51 4.911 6.051 6.051 0 006.515 2.9A5.985 5.985 0 0013.26 24a6.056 6.056 0 005.772-4.206 5.99 5.99 0 003.997-2.9 6.056 6.056 0 00-.747-7.073zM13.26 22.43a4.476 4.476 0 01-2.876-1.04l.141-.081 4.779-2.758a.795.795 0 00.392-.681v-6.737l2.02 1.168a.071.071 0 01.038.052v5.583a4.504 4.504 0 01-4.494 4.494zM3.6 18.304a4.47 4.47 0 01-.535-3.014l.142.085 4.783 2.759a.771.771 0 00.78 0l5.843-3.369v2.332a.08.08 0 01-.033.062L9.74 19.95a4.5 4.5 0 01-6.14-1.646zM2.34 7.896a4.508 4.508 0 012.366-1.973V11.6a.766.766 0 00.388.676l5.815 3.355-2.02 1.168a.076.076 0 01-.071 0l-4.83-2.786A4.504 4.504 0 012.34 7.872v.024zm16.597 3.855l-5.833-3.387L15.119 7.2a.076.076 0 01.071 0l4.83 2.791a4.494 4.494 0 01-.676 8.105v-5.678a.79.79 0 00-.407-.667zm2.01-3.023l-.141-.085-4.774-2.782a.776.776 0 00-.785 0L9.409 9.23V6.897a.066.066 0 01.028-.061l4.83-2.787a4.5 4.5 0 016.68 4.66l-.004.055zm-16.268 4.5L2.299 11.06a.077.077 0 01-.038-.057V5.425a4.493 4.493 0 017.375-3.453l-.142.08L4.715 4.81a.795.795 0 00-.393.681l-.001 6.75zm1.096-2.37l2.602-1.5 2.607 1.5v2.999l-2.597 1.5-2.607-1.5-.005-2.999z'/%3E%3C/svg%3E",
    alt: "OpenAI"
  },
  "Formation Bio": {
    logo: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24'%3E%3Ccircle cx='12' cy='12' r='10' fill='%2310B981'/%3E%3Cpath fill='white' d='M9 7h6v2H9zm-2 4h10v2H7zm2 4h6v2H9z'/%3E%3C/svg%3E",
    alt: "Formation Bio"
  },
  "Cambridge Quantum Computing": {
    logo: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24'%3E%3Ccircle cx='12' cy='12' r='10' fill='%238B5CF6'/%3E%3Cpath fill='white' d='M6 6h12v12H6z'/%3E%3C/svg%3E",
    alt: "Cambridge Quantum Computing"
  }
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
  const pharmaLogo = companyLogos[partnership.pharmaCompany];
  const partnerLogo = companyLogos[partnership.partner];
  
  return (
    <div className="bg-white rounded-2xl shadow-lg p-8 interactive-hover">
      <div className="flex items-start justify-between mb-6">
        <div className="flex items-center">
          <div className="w-16 h-16 bg-white rounded-xl mr-4 flex items-center justify-center p-2 shadow-sm border">
            {pharmaLogo ? (
              <img 
                src={pharmaLogo.logo} 
                alt={pharmaLogo.alt} 
                className="w-full h-full object-contain"
              />
            ) : (
              <div className={`w-full h-full ${companyColor} rounded-lg flex items-center justify-center`}>
                <span className="text-white font-bold text-xl">
                  {partnership.pharmaCompany === "Johnson & Johnson" ? "J&J" : partnership.pharmaCompany.charAt(0)}
                </span>
              </div>
            )}
          </div>
          <div className="flex items-center">
            <div>
              <h3 className="text-2xl font-bold text-gray-900">{partnership.pharmaCompany}</h3>
              <p className="text-gray-600">Partnership with {partnership.partner}</p>
            </div>
            {partnerLogo && (
              <div className="w-12 h-12 bg-white rounded-lg ml-4 flex items-center justify-center p-2 shadow-sm border">
                <img 
                  src={partnerLogo.logo} 
                  alt={partnerLogo.alt} 
                  className="w-full h-full object-contain"
                />
              </div>
            )}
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
