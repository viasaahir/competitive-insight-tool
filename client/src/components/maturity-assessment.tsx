import React, { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import type { Company } from "@shared/schema";

const getCommitmentColor = (level: string) => {
  switch (level?.toLowerCase()) {
    case "extensive":
      return "bg-[var(--pharma-purple-800)]";
    case "significant":
      return "bg-[var(--pharma-purple-600)]";
    case "limited":
      return "bg-[var(--pharma-purple-400)]";
    case "minimal":
      return "bg-[var(--pharma-purple-200)]";
    default:
      return "bg-gray-200";
  }
};

const getCategoryColor = (category: string) => {
  switch (category) {
    case "disruptors":
      return "border-l-[var(--pharma-purple-600)]";
    case "integrators":
      return "border-l-[var(--pharma-purple-400)]";
    case "followers":
      return "border-l-[var(--pharma-purple-200)]";
    default:
      return "border-l-gray-300";
  }
};

const getCategoryBg = (category: string) => {
  switch (category) {
    case "disruptors":
      return "bg-[var(--pharma-purple-50)]";
    case "integrators":
      return "bg-[var(--pharma-purple-100)]";
    case "followers":
      return "bg-[var(--pharma-purple-50)]";
    default:
      return "bg-gray-50";
  }
};

const getCategoryDot = (category: string) => {
  switch (category) {
    case "disruptors":
      return "bg-[var(--pharma-purple-600)]";
    case "integrators":
      return "bg-[var(--pharma-purple-400)]";
    case "followers":
      return "bg-[var(--pharma-purple-200)]";
    default:
      return "bg-gray-400";
  }
};

const categoryLabels = {
  disruptors: "Digital Disruptors",
  integrators: "Digital Integrators", 
  followers: "Digital Followers"
};

export default function MaturityAssessment() {
  const [companyFilter, setCompanyFilter] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("");

  const { data: companies = [], isLoading } = useQuery<Company[]>({
    queryKey: ["/api/companies"],
  });

  if (isLoading) {
    return (
      <section id="maturity-assessment" className="section-padding bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="animate-pulse">
            <div className="h-8 bg-gray-300 rounded w-3/4 mb-4"></div>
            <div className="h-6 bg-gray-300 rounded w-1/2 mb-12"></div>
            <div className="bg-white rounded-2xl h-96"></div>
          </div>
        </div>
      </section>
    );
  }

  // Group companies by category
  const companiesByCategory = companies.reduce((acc, company) => {
    if (!acc[company.category]) {
      acc[company.category] = [];
    }
    acc[company.category].push(company);
    return acc;
  }, {} as Record<string, Company[]>);

  // Filter companies based on selected filters
  let filteredCompanies = companies;
  if (companyFilter && companyFilter !== "all") {
    filteredCompanies = filteredCompanies.filter(c => c.category === companyFilter);
  }

  return (
    <section id="maturity-assessment" className="section-padding bg-gray-50">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-4xl font-bold text-[var(--pharma-purple-900)] mb-4">
          Overall 2024 Digital Maturity and 2025 External Digital Initiatives Trend Evaluation of Large-Cap Pharmaceuticals Companies
        </h2>
        <p className="text-xl text-gray-600 mb-12">Interactive assessment matrix showing commitment levels across key digital categories</p>

        {/* Filter Controls */}
        <div className="flex flex-wrap gap-4 mb-8">
          <Select value={companyFilter} onValueChange={setCompanyFilter}>
            <SelectTrigger className="w-64">
              <SelectValue placeholder="All Companies" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Companies</SelectItem>
              <SelectItem value="disruptors">Digital Disruptors</SelectItem>
              <SelectItem value="integrators">Digital Integrators</SelectItem>
              <SelectItem value="followers">Digital Followers</SelectItem>
            </SelectContent>
          </Select>
          <Select value={categoryFilter} onValueChange={setCategoryFilter}>
            <SelectTrigger className="w-64">
              <SelectValue placeholder="All Categories" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Categories</SelectItem>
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
                <tr className="bg-[var(--pharma-purple-600)] text-white">
                  <th className="px-6 py-4 text-left font-semibold min-w-64">Large-Cap Pharma Companies (&gt; $100B)</th>
                  <th className="px-4 py-4 text-center font-semibold min-w-48">2023 Digital Maturity Assessment and Readiness Scoring by CB Insights</th>
                  <th className="px-4 py-4 text-center font-semibold bg-[var(--pharma-purple-500)] min-w-32">Clinical Trial Design</th>
                  <th className="px-4 py-4 text-center font-semibold bg-[var(--pharma-purple-500)] min-w-32">Patient Recruitment</th>
                  <th className="px-4 py-4 text-center font-semibold bg-[var(--pharma-purple-500)] min-w-32">Drug Discovery</th>
                  <th className="px-4 py-4 text-center font-semibold bg-[var(--pharma-purple-500)] min-w-32">Drug Development</th>
                  <th className="px-4 py-4 text-center font-semibold bg-[var(--pharma-purple-500)] min-w-32">Commercial</th>
                  <th className="px-4 py-4 text-center font-semibold bg-[var(--pharma-purple-500)] min-w-32">Vaccines</th>
                  <th className="px-4 py-4 text-center font-semibold bg-[var(--pharma-purple-500)] min-w-32">Manufacturing and Supply</th>
                  <th className="px-4 py-4 text-center font-semibold bg-[var(--pharma-purple-500)] min-w-32">Patient Wellness</th>
                </tr>
              </thead>
              <tbody>
                {Object.entries(companiesByCategory).map(([category, categoryCompanies]) => (
                  <React.Fragment key={category}>
                    {/* Category Header */}
                    <tr className={`border-b border-l-4 ${getCategoryColor(category)}`}>
                      <td className={`px-6 py-4 font-semibold ${getCategoryBg(category)}`}>
                        <div className="flex items-center">
                          <div className={`w-3 h-3 ${getCategoryDot(category)} rounded-full mr-3`}></div>
                          {categoryLabels[category as keyof typeof categoryLabels]}
                        </div>
                      </td>
                      <td colSpan={5} className={getCategoryBg(category)}></td>
                    </tr>
                    
                    {/* Company Rows */}
                    {categoryCompanies
                      .filter(company => !companyFilter || companyFilter === "all" || company.category === companyFilter)
                      .map((company) => (
                      <tr key={company.id} className="border-b hover:bg-gray-50 transition-colors">
                        <td className="px-6 py-4 font-medium">{company.name}</td>
                        <td className="px-4 py-4 text-center font-bold">{company.digitalMaturityScore}/100</td>
                        <td className={`px-4 py-4 text-center ${getCommitmentColor(company.commitmentLevels?.drugDiscovery || "")}`}></td>
                        <td className={`px-4 py-4 text-center ${getCommitmentColor(company.commitmentLevels?.clinicalTrialDesign || "")}`}></td>
                        <td className={`px-4 py-4 text-center ${getCommitmentColor(company.commitmentLevels?.clinicalTrialOperations || "")}`}></td>
                        <td className={`px-4 py-4 text-center ${getCommitmentColor(company.commitmentLevels?.patientSegmentation || "")}`}></td>
                      </tr>
                    ))}
                  </React.Fragment>
                ))}
              </tbody>
            </table>
          </div>
          
          {/* Legend */}
          <div className="p-6 bg-gray-50 border-t">
            <h4 className="font-semibold text-gray-800 mb-3">Legend</h4>
            <div className="flex flex-wrap gap-6">
              <div className="flex items-center">
                <div className="w-4 h-4 bg-[var(--pharma-purple-800)] rounded mr-2"></div>
                <span className="text-sm">Extensive & Strategic commitment</span>
              </div>
              <div className="flex items-center">
                <div className="w-4 h-4 bg-[var(--pharma-purple-600)] rounded mr-2"></div>
                <span className="text-sm">Significant commitment</span>
              </div>
              <div className="flex items-center">
                <div className="w-4 h-4 bg-[var(--pharma-purple-400)] rounded mr-2"></div>
                <span className="text-sm">Limited commitment</span>
              </div>
              <div className="flex items-center">
                <div className="w-4 h-4 bg-[var(--pharma-purple-200)] rounded mr-2"></div>
                <span className="text-sm">Minimal commitment</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
