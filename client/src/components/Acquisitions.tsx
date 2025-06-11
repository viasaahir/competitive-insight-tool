import { useQuery } from "@tanstack/react-query";
import type { Acquisition } from "@shared/schema";
import { Badge } from "@/components/ui/badge";

export default function Acquisitions() {
  const { data: acquisitions, isLoading } = useQuery<Acquisition[]>({
    queryKey: ["/api/acquisitions"],
  });

  if (isLoading) {
    return (
      <section id="acquisitions" className="py-20 bg-gray-50">
        <div className="max-w-6xl mx-auto px-6">
          <div className="animate-pulse">
            <div className="h-8 bg-gray-200 rounded w-3/4 mb-4"></div>
            <div className="h-4 bg-gray-200 rounded w-1/2 mb-16"></div>
            <div className="space-y-8">
              {[...Array(4)].map((_, i) => (
                <div key={i} className="bg-white rounded-2xl h-48"></div>
              ))}
            </div>
          </div>
        </div>
      </section>
    );
  }

  const getCompanyInitials = (name: string) => {
    return name.split(' ').map(word => word[0]).join('').toUpperCase();
  };

  const getCompanyColor = (name: string) => {
    const colors: Record<string, string> = {
      "Roche": "bg-red-500",
      "Bayer": "bg-green-600",
      "Sanofi": "bg-orange-500", 
      "Johnson & Johnson": "bg-blue-600",
      "J&J": "bg-blue-600"
    };
    return colors[name] || "bg-purple-500";
  };

  const getDealTypeColor = (dealType: string) => {
    const colors: Record<string, string> = {
      "Strategic Partnership": "bg-purple-100 text-purple-800",
      "Technology Integration": "bg-cyan-100 text-cyan-800",
      "AI Collaboration": "bg-emerald-100 text-emerald-800",
      "Quantum Computing": "bg-violet-100 text-violet-800"
    };
    return colors[dealType] || "bg-gray-100 text-gray-800";
  };

  const getTechTagColor = (tech: string) => {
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
      "Molecular Simulation": "bg-green-100 text-green-800"
    };
    return colors[tech] || "bg-gray-100 text-gray-800";
  };

  return (
    <section id="acquisitions" className="py-20 bg-gray-50">
      <div className="max-w-6xl mx-auto px-6">
        <h2 className="text-4xl font-bold text-pharma-purple-900 mb-4">
          Q4 Digital Acquisitions and Partnerships from Big Cap Pharma Competitors
        </h2>
        <p className="text-xl text-gray-600 mb-16">
          Strategic partnerships and acquisitions driving digital transformation across the pharmaceutical industry
        </p>

        <div className="space-y-8">
          {acquisitions?.map((acquisition) => (
            <div
              key={acquisition.id}
              className={`bg-white rounded-2xl shadow-lg p-8 hover:shadow-xl transition-shadow ${
                acquisition.pharmaCompany === "Sanofi" ? "border-2 border-purple-200" : ""
              }`}
            >
              <div className="flex items-start justify-between mb-6">
                <div className="flex items-center">
                  <div className={`w-16 h-16 ${getCompanyColor(acquisition.pharmaCompany)} rounded-xl mr-4 flex items-center justify-center`}>
                    <span className="text-white font-bold text-xl">
                      {getCompanyInitials(acquisition.pharmaCompany)}
                    </span>
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold text-gray-900">{acquisition.pharmaCompany}</h3>
                    <p className="text-gray-600">{acquisition.description?.split(',')[0] || `Partnership with ${acquisition.partnerCompany}`}</p>
                  </div>
                </div>
                <div className="text-right">
                  <div className={`px-3 py-1 rounded-full text-sm font-medium ${getDealTypeColor(acquisition.dealType)}`}>
                    {acquisition.dealType}
                  </div>
                  <p className="text-gray-500 text-sm mt-1">Deal Value: {acquisition.dealValue}</p>
                </div>
              </div>
              
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <h4 className="font-bold text-pharma-purple-900 mb-2">Partnership Details</h4>
                  <p className="text-gray-700">{acquisition.description}</p>
                </div>
                <div>
                  <h4 className="font-bold text-pharma-purple-900 mb-2">Strategic Rationale</h4>
                  <p className="text-gray-700">{acquisition.strategicRationale}</p>
                </div>
              </div>
              
              <div className="mt-4 flex flex-wrap gap-2">
                {(acquisition.technologies as string[]).map((tech, index) => (
                  <Badge key={index} variant="secondary" className={getTechTagColor(tech)}>
                    {tech}
                  </Badge>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
