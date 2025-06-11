import { useQuery } from "@tanstack/react-query";
import type { TechCompany } from "@shared/schema";
import { techCompanyIcons } from "@/lib/data";
import { CheckCircle } from "lucide-react";

export default function TechGiants() {
  const { data: techCompanies, isLoading } = useQuery<TechCompany[]>({
    queryKey: ["/api/tech-companies"],
  });

  if (isLoading) {
    return (
      <section id="tech-giants" className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-6">
          <div className="animate-pulse">
            <div className="h-8 bg-gray-200 rounded w-1/2 mb-4"></div>
            <div className="h-4 bg-gray-200 rounded w-3/4 mb-16"></div>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {[...Array(6)].map((_, i) => (
                <div key={i} className="bg-gray-200 rounded-2xl h-64"></div>
              ))}
            </div>
          </div>
        </div>
      </section>
    );
  }

  const getGradientClass = (gradientColors: string) => {
    return `bg-gradient-to-br ${gradientColors}`;
  };

  const getBackgroundClass = (name: string) => {
    const backgrounds: Record<string, string> = {
      Google: "from-blue-50 to-indigo-50",
      AWS: "from-orange-50 to-yellow-50", 
      Microsoft: "from-blue-50 to-cyan-50",
      Snowflake: "from-cyan-50 to-blue-50",
      Apple: "from-gray-50 to-slate-50",
      OpenAI: "from-green-50 to-emerald-50"
    };
    return backgrounds[name] || "from-gray-50 to-slate-50";
  };

  const getIconColor = (name: string) => {
    const colors: Record<string, string> = {
      Google: "text-blue-600",
      AWS: "text-orange-600",
      Microsoft: "text-blue-600", 
      Snowflake: "text-cyan-600",
      Apple: "text-gray-600",
      OpenAI: "text-green-600"
    };
    return colors[name] || "text-gray-600";
  };

  return (
    <section id="tech-giants" className="py-20 bg-white">
      <div className="max-w-6xl mx-auto px-6">
        <h2 className="text-4xl font-bold text-pharma-purple-900 mb-4">Q4 News from the Tech Giants</h2>
        <p className="text-xl text-gray-600 mb-16">
          Key innovations and partnerships from major technology companies relevant to pharmaceutical industry
        </p>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {techCompanies?.map((company) => (
            <div
              key={company.id}
              className={`bg-gradient-to-br ${getBackgroundClass(company.name)} rounded-2xl p-8 hover:shadow-lg transition-shadow`}
            >
              <div className={`w-16 h-16 ${getGradientClass(company.gradientColors || 'from-gray-500 to-gray-600')} rounded-xl mb-6 flex items-center justify-center`}>
                <i className={`${techCompanyIcons[company.name] || 'fas fa-building'} text-2xl text-white`}></i>
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">{company.name}</h3>
              <p className="text-gray-600 mb-4">{company.description}</p>
              <div className="space-y-2">
                {(company.innovations as string[]).map((innovation, index) => (
                  <div key={index} className="flex items-center text-sm">
                    <CheckCircle className={`w-4 h-4 mr-2 ${getIconColor(company.name)}`} />
                    <span className={getIconColor(company.name)}>{innovation}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
