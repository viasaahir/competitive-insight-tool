import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import type { Company } from "@shared/schema";
import { commitmentLevelColors } from "@/lib/data";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

export default function MaturityAssessment() {
  const [companyFilter, setCompanyFilter] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("");
  
  const { data: companies, isLoading } = useQuery<Company[]>({
    queryKey: ["/api/companies"],
  });

  if (isLoading) {
    return (
      <section id="maturity-assessment" className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="animate-pulse">
            <div className="h-8 bg-gray-200 rounded w-3/4 mb-4"></div>
            <div className="h-4 bg-gray-200 rounded w-1/2 mb-12"></div>
            <div className="bg-white rounded-2xl h-96"></div>
          </div>
        </div>
      </section>
    );
  }

  const getCommitmentLevel = (level: string) => {
    const levelMap: Record<string, string> = {
      extensive: "Extensive & Strategic commitment",
      significant: "Significant commitment", 
      limited: "Limited commitment",
      minimal: "Minimal commitment"
    };
    return levelMap[level] || level;
  };

  const filteredCompanies = companies?.filter(company => {
    if (companyFilter && company.category !== companyFilter) return false;
    return true;
  }) || [];

  const groupedCompanies = {
    "Digital Disruptors": filteredCompanies.filter(c => c.category === "Digital Disruptors"),
    "Digital Integrators": filteredCompanies.filter(c => c.category === "Digital Integrators"),
    "Digital Followers": filteredCompanies.filter(c => c.category === "Digital Followers")
  };

  return (
    <section id="maturity-assessment" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6">
        <h2 className="text-4xl font-bold text-pharma-purple-900 mb-4">
          Overall 2023 Digital maturity and 2024 External Digital Initiatives trend evaluation of Large-Cap Pharmaceuticals companies
        </h2>
        <p className="text-xl text-gray-600 mb-12">
          Interactive assessment matrix showing commitment levels across key digital categories
        </p>

        {/* Filter Controls */}
        <div className="flex flex-wrap gap-4 mb-8">
          <Select value={companyFilter} onValueChange={setCompanyFilter}>
            <SelectTrigger className="w-48">
              <SelectValue placeholder="All Companies" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="">All Companies</SelectItem>
              <SelectItem value="Digital Disruptors">Digital Disruptors</SelectItem>
              <SelectItem value="Digital Integrators">Digital Integrators</SelectItem>
              <SelectItem value="Digital Followers">Digital Followers</SelectItem>
            </SelectContent>
          </Select>
          
          <Select value={categoryFilter} onValueChange={setCategoryFilter}>
            <SelectTrigger className="w-48">
              <SelectValue placeholder="All Categories" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="">All Categories</SelectItem>
              <SelectItem value="discovery">Drug Discovery</SelectItem>
              <SelectItem value="design">Clinical Trial Design</SelectItem>
              <SelectItem value="operations">Clinical Trial Operations</SelectItem>
              <SelectItem value="segmentation">Patient Segmentation</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Digital Maturity Matrix */}
        <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="bg-pharma-purple-600 text-white">
                  <th className="px-6 py-4 text-left font-semibold">
                    Large-Cap Pharma Companies (&gt; $100B)
                  </th>
                  <th className="px-4 py-4 text-center font-semibold">
                    2023 Digital Maturity Assessment and Readiness Scoring by CB Insights
                  </th>
                  <th className="px-4 py-4 text-center font-semibold bg-pharma-purple-500">
                    Drug Discovery
                  </th>
                  <th className="px-4 py-4 text-center font-semibold bg-pharma-purple-500">
                    Clinical Trial Design
                  </th>
                  <th className="px-4 py-4 text-center font-semibold bg-pharma-purple-500">
                    Clinical Trial Operations
                  </th>
                  <th className="px-4 py-4 text-center font-semibold bg-pharma-purple-500">
                    Patient segmentation
                  </th>
                </tr>
              </thead>
              <tbody>
                {Object.entries(groupedCompanies).map(([category, categoryCompanies]) => (
                  <tbody key={category}>
                    <tr className={`border-b border-l-4 ${
                      category === "Digital Disruptors" ? "border-l-pharma-purple-600" :
                      category === "Digital Integrators" ? "border-l-pharma-purple-400" :
                      "border-l-pharma-purple-200"
                    }`}>
                      <td className={`px-6 py-4 font-semibold ${
                        category === "Digital Disruptors" ? "bg-pharma-purple-50" :
                        category === "Digital Integrators" ? "bg-pharma-purple-100" :
                        "bg-pharma-purple-50"
                      }`}>
                        <div className="flex items-center">
                          <div className={`w-3 h-3 rounded-full mr-3 ${
                            category === "Digital Disruptors" ? "bg-pharma-purple-600" :
                            category === "Digital Integrators" ? "bg-pharma-purple-400" :
                            "bg-pharma-purple-200"
                          }`}></div>
                          {category}
                        </div>
                      </td>
                      <td colSpan={5} className={
                        category === "Digital Disruptors" ? "bg-pharma-purple-50" :
                        category === "Digital Integrators" ? "bg-pharma-purple-100" :
                        "bg-pharma-purple-50"
                      }></td>
                    </tr>
                    {categoryCompanies.map((company) => {
                      const commitments = company.commitmentLevels as Record<string, string>;
                      return (
                        <tr key={company.id} className="border-b hover:bg-gray-50">
                          <td className="px-6 py-4 font-medium">{company.name}</td>
                          <td className="px-4 py-4 text-center font-bold">
                            {company.digitalMaturityScore}/100
                          </td>
                          <td className={`px-4 py-4 text-center ${commitmentLevelColors[commitments.drugDiscovery as keyof typeof commitmentLevelColors]}`}></td>
                          <td className={`px-4 py-4 text-center ${commitmentLevelColors[commitments.clinicalTrialDesign as keyof typeof commitmentLevelColors]}`}></td>
                          <td className={`px-4 py-4 text-center ${commitmentLevelColors[commitments.clinicalTrialOperations as keyof typeof commitmentLevelColors]}`}></td>
                          <td className={`px-4 py-4 text-center ${commitmentLevelColors[commitments.patientSegmentation as keyof typeof commitmentLevelColors]}`}></td>
                        </tr>
                      );
                    })}
                  </tbody>
                ))}
              </tbody>
            </table>
          </div>
          
          {/* Legend */}
          <div className="p-6 bg-gray-50 border-t">
            <h4 className="font-semibold text-gray-800 mb-3">Legend</h4>
            <div className="flex flex-wrap gap-6">
              <div className="flex items-center">
                <div className="w-4 h-4 bg-pharma-purple-800 rounded mr-2"></div>
                <span className="text-sm">Extensive & Strategic commitment</span>
              </div>
              <div className="flex items-center">
                <div className="w-4 h-4 bg-pharma-purple-600 rounded mr-2"></div>
                <span className="text-sm">Significant commitment</span>
              </div>
              <div className="flex items-center">
                <div className="w-4 h-4 bg-pharma-purple-400 rounded mr-2"></div>
                <span className="text-sm">Limited commitment</span>
              </div>
              <div className="flex items-center">
                <div className="w-4 h-4 bg-pharma-purple-200 rounded mr-2"></div>
                <span className="text-sm">Minimal commitment</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
