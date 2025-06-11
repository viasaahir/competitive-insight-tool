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

        {/* Key Insights Summary */}
        <div className="grid md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white rounded-xl p-6 shadow-lg">
            <h3 className="text-lg font-bold text-green-800 mb-2">AI Transformation Leaders</h3>
            <div className="text-sm text-gray-600">
              <div>Roche (95/100) - Massive $2.2B+ investment</div>
              <div>Sanofi (90/100) - Strategic partnerships leader</div>
              <div>Novartis (88/100) - Microsoft AI Innovation Lab</div>
            </div>
          </div>
          <div className="bg-white rounded-xl p-6 shadow-lg">
            <h3 className="text-lg font-bold text-blue-800 mb-2">Investment Highlights</h3>
            <div className="text-sm text-gray-600">
              <div>• Roche: $1.9B Flatiron Health acquisition</div>
              <div>• Sanofi: $180M equity in Owkin</div>
              <div>• Novartis: $500M+ AI lab commitment</div>
            </div>
          </div>
          <div className="bg-white rounded-xl p-6 shadow-lg">
            <h3 className="text-lg font-bold text-purple-800 mb-2">Key Trends</h3>
            <div className="text-sm text-gray-600">
              <div>• Patent filings up 104% (Roche)</div>
              <div>• Strategic M&A accelerating</div>
              <div>• Chief Digital Officer appointments</div>
            </div>
          </div>
        </div>

        {/* Digital AI Transformation Scorecard */}
        <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="bg-[var(--pharma-purple-600)] text-white">
                  <th className="px-6 py-4 text-left font-semibold min-w-40">Company</th>
                  <th className="px-4 py-4 text-center font-semibold bg-[var(--pharma-purple-500)] min-w-32">Financial Investment in AI</th>
                  <th className="px-4 py-4 text-center font-semibold bg-[var(--pharma-purple-500)] min-w-32">AI Talent & Hiring</th>
                  <th className="px-4 py-4 text-center font-semibold bg-[var(--pharma-purple-500)] min-w-32">AI/Digital Partnerships & M&A</th>
                  <th className="px-4 py-4 text-center font-semibold bg-[var(--pharma-purple-500)] min-w-32">AI-Related Patent Filings</th>
                  <th className="px-4 py-4 text-center font-semibold min-w-32">Overall Digital AI Score</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b hover:bg-gray-50 transition-colors">
                  <td className="px-6 py-4 font-medium">Roche</td>
                  <td className="px-4 py-4 text-center">
                    <div className="flex flex-col items-center">
                      <span className="font-bold text-lg">25/25</span>
                      <span className="text-xs text-gray-600">Massive ($2.2B+)</span>
                    </div>
                  </td>
                  <td className="px-4 py-4 text-center">
                    <div className="flex flex-col items-center">
                      <span className="font-bold text-lg">23/25</span>
                      <span className="text-xs text-gray-600">Strong AI Leadership</span>
                    </div>
                  </td>
                  <td className="px-4 py-4 text-center">
                    <div className="flex flex-col items-center">
                      <span className="font-bold text-lg">25/25</span>
                      <span className="text-xs text-gray-600">Flatiron ($1.9B)</span>
                    </div>
                  </td>
                  <td className="px-4 py-4 text-center">
                    <div className="flex flex-col items-center">
                      <span className="font-bold text-lg">22/25</span>
                      <span className="text-xs text-gray-600">+104% Growth</span>
                    </div>
                  </td>
                  <td className="px-4 py-4 text-center">
                    <div className="bg-green-100 rounded-lg p-2">
                      <span className="font-bold text-xl text-green-800">95/100</span>
                    </div>
                  </td>
                </tr>
                <tr className="border-b hover:bg-gray-50 transition-colors">
                  <td className="px-6 py-4 font-medium">Sanofi</td>
                  <td className="px-4 py-4 text-center">
                    <div className="flex flex-col items-center">
                      <span className="font-bold text-lg">25/25</span>
                      <span className="text-xs text-gray-600">Very High ($300M+)</span>
                    </div>
                  </td>
                  <td className="px-4 py-4 text-center">
                    <div className="flex flex-col items-center">
                      <span className="font-bold text-lg">20/25</span>
                      <span className="text-xs text-gray-600">Growing Teams</span>
                    </div>
                  </td>
                  <td className="px-4 py-4 text-center">
                    <div className="flex flex-col items-center">
                      <span className="font-bold text-lg">25/25</span>
                      <span className="text-xs text-gray-600">Owkin ($180M)</span>
                    </div>
                  </td>
                  <td className="px-4 py-4 text-center">
                    <div className="flex flex-col items-center">
                      <span className="font-bold text-lg">20/25</span>
                      <span className="text-xs text-gray-600">Accelerating</span>
                    </div>
                  </td>
                  <td className="px-4 py-4 text-center">
                    <div className="bg-green-100 rounded-lg p-2">
                      <span className="font-bold text-xl text-green-800">90/100</span>
                    </div>
                  </td>
                </tr>
                <tr className="border-b hover:bg-gray-50 transition-colors">
                  <td className="px-6 py-4 font-medium">Novartis</td>
                  <td className="px-4 py-4 text-center">
                    <div className="flex flex-col items-center">
                      <span className="font-bold text-lg">24/25</span>
                      <span className="text-xs text-gray-600">Very High ($500M+)</span>
                    </div>
                  </td>
                  <td className="px-4 py-4 text-center">
                    <div className="flex flex-col items-center">
                      <span className="font-bold text-lg">22/25</span>
                      <span className="text-xs text-gray-600">Early Mover</span>
                    </div>
                  </td>
                  <td className="px-4 py-4 text-center">
                    <div className="flex flex-col items-center">
                      <span className="font-bold text-lg">24/25</span>
                      <span className="text-xs text-gray-600">Microsoft AI Lab</span>
                    </div>
                  </td>
                  <td className="px-4 py-4 text-center">
                    <div className="flex flex-col items-center">
                      <span className="font-bold text-lg">18/25</span>
                      <span className="text-xs text-gray-600">Steady Growth</span>
                    </div>
                  </td>
                  <td className="px-4 py-4 text-center">
                    <div className="bg-green-100 rounded-lg p-2">
                      <span className="font-bold text-xl text-green-800">88/100</span>
                    </div>
                  </td>
                </tr>
                <tr className="border-b hover:bg-gray-50 transition-colors">
                  <td className="px-6 py-4 font-medium">Johnson & Johnson</td>
                  <td className="px-4 py-4 text-center">
                    <div className="flex flex-col items-center">
                      <span className="font-bold text-lg">22/25</span>
                      <span className="text-xs text-gray-600">High (Multi-faceted)</span>
                    </div>
                  </td>
                  <td className="px-4 py-4 text-center">
                    <div className="flex flex-col items-center">
                      <span className="font-bold text-lg">23/25</span>
                      <span className="text-xs text-gray-600">AI Collaboration Hub</span>
                    </div>
                  </td>
                  <td className="px-4 py-4 text-center">
                    <div className="flex flex-col items-center">
                      <span className="font-bold text-lg">22/25</span>
                      <span className="text-xs text-gray-600">NVIDIA Partnership</span>
                    </div>
                  </td>
                  <td className="px-4 py-4 text-center">
                    <div className="flex flex-col items-center">
                      <span className="font-bold text-lg">18/25</span>
                      <span className="text-xs text-gray-600">Moderate Activity</span>
                    </div>
                  </td>
                  <td className="px-4 py-4 text-center">
                    <div className="bg-blue-100 rounded-lg p-2">
                      <span className="font-bold text-xl text-blue-800">85/100</span>
                    </div>
                  </td>
                </tr>
                <tr className="border-b hover:bg-gray-50 transition-colors">
                  <td className="px-6 py-4 font-medium">AstraZeneca</td>
                  <td className="px-4 py-4 text-center">
                    <div className="flex flex-col items-center">
                      <span className="font-bold text-lg">21/25</span>
                      <span className="text-xs text-gray-600">High (Undisclosed)</span>
                    </div>
                  </td>
                  <td className="px-4 py-4 text-center">
                    <div className="flex flex-col items-center">
                      <span className="font-bold text-lg">20/25</span>
                      <span className="text-xs text-gray-600">In-house AI Unit</span>
                    </div>
                  </td>
                  <td className="px-4 py-4 text-center">
                    <div className="flex flex-col items-center">
                      <span className="font-bold text-lg">23/25</span>
                      <span className="text-xs text-gray-600">BenevolentAI</span>
                    </div>
                  </td>
                  <td className="px-4 py-4 text-center">
                    <div className="flex flex-col items-center">
                      <span className="font-bold text-lg">17/25</span>
                      <span className="text-xs text-gray-600">Selective Focus</span>
                    </div>
                  </td>
                  <td className="px-4 py-4 text-center">
                    <div className="bg-blue-100 rounded-lg p-2">
                      <span className="font-bold text-xl text-blue-800">81/100</span>
                    </div>
                  </td>
                </tr>
                <tr className="border-b hover:bg-gray-50 transition-colors">
                  <td className="px-6 py-4 font-medium">Pfizer</td>
                  <td className="px-4 py-4 text-center">
                    <div className="flex flex-col items-center">
                      <span className="font-bold text-lg">20/25</span>
                      <span className="text-xs text-gray-600">Medium-High</span>
                    </div>
                  </td>
                  <td className="px-4 py-4 text-center">
                    <div className="flex flex-col items-center">
                      <span className="font-bold text-lg">18/25</span>
                      <span className="text-xs text-gray-600">Growing Teams</span>
                    </div>
                  </td>
                  <td className="px-4 py-4 text-center">
                    <div className="flex flex-col items-center">
                      <span className="font-bold text-lg">19/25</span>
                      <span className="text-xs text-gray-600">XtalPi Partnership</span>
                    </div>
                  </td>
                  <td className="px-4 py-4 text-center">
                    <div className="flex flex-col items-center">
                      <span className="font-bold text-lg">16/25</span>
                      <span className="text-xs text-gray-600">Selective Filings</span>
                    </div>
                  </td>
                  <td className="px-4 py-4 text-center">
                    <div className="bg-yellow-100 rounded-lg p-2">
                      <span className="font-bold text-xl text-yellow-800">73/100</span>
                    </div>
                  </td>
                </tr>
                <tr className="border-b hover:bg-gray-50 transition-colors">
                  <td className="px-6 py-4 font-medium">Bayer</td>
                  <td className="px-4 py-4 text-center">
                    <div className="flex flex-col items-center">
                      <span className="font-bold text-lg">19/25</span>
                      <span className="text-xs text-gray-600">Medium-High</span>
                    </div>
                  </td>
                  <td className="px-4 py-4 text-center">
                    <div className="flex flex-col items-center">
                      <span className="font-bold text-lg">17/25</span>
                      <span className="text-xs text-gray-600">Digital Innovation</span>
                    </div>
                  </td>
                  <td className="px-4 py-4 text-center">
                    <div className="flex flex-col items-center">
                      <span className="font-bold text-lg">21/25</span>
                      <span className="text-xs text-gray-600">Recursion ($50M)</span>
                    </div>
                  </td>
                  <td className="px-4 py-4 text-center">
                    <div className="flex flex-col items-center">
                      <span className="font-bold text-lg">14/25</span>
                      <span className="text-xs text-gray-600">Limited Activity</span>
                    </div>
                  </td>
                  <td className="px-4 py-4 text-center">
                    <div className="bg-yellow-100 rounded-lg p-2">
                      <span className="font-bold text-xl text-yellow-800">71/100</span>
                    </div>
                  </td>
                </tr>
                <tr className="border-b hover:bg-gray-50 transition-colors">
                  <td className="px-6 py-4 font-medium">Merck & Co.</td>
                  <td className="px-4 py-4 text-center">
                    <div className="flex flex-col items-center">
                      <span className="font-bold text-lg">17/25</span>
                      <span className="text-xs text-gray-600">Medium</span>
                    </div>
                  </td>
                  <td className="px-4 py-4 text-center">
                    <div className="flex flex-col items-center">
                      <span className="font-bold text-lg">16/25</span>
                      <span className="text-xs text-gray-600">Chief Data Officer</span>
                    </div>
                  </td>
                  <td className="px-4 py-4 text-center">
                    <div className="flex flex-col items-center">
                      <span className="font-bold text-lg">18/25</span>
                      <span className="text-xs text-gray-600">Absci ($610M)</span>
                    </div>
                  </td>
                  <td className="px-4 py-4 text-center">
                    <div className="flex flex-col items-center">
                      <span className="font-bold text-lg">15/25</span>
                      <span className="text-xs text-gray-600">Conservative</span>
                    </div>
                  </td>
                  <td className="px-4 py-4 text-center">
                    <div className="bg-yellow-100 rounded-lg p-2">
                      <span className="font-bold text-xl text-yellow-800">66/100</span>
                    </div>
                  </td>
                </tr>
                <tr className="border-b hover:bg-gray-50 transition-colors">
                  <td className="px-6 py-4 font-medium">AbbVie</td>
                  <td className="px-4 py-4 text-center">
                    <div className="flex flex-col items-center">
                      <span className="font-bold text-lg">15/25</span>
                      <span className="text-xs text-gray-600">Medium-Low</span>
                    </div>
                  </td>
                  <td className="px-4 py-4 text-center">
                    <div className="flex flex-col items-center">
                      <span className="font-bold text-lg">15/25</span>
                      <span className="text-xs text-gray-600">AI Advisory Council</span>
                    </div>
                  </td>
                  <td className="px-4 py-4 text-center">
                    <div className="flex flex-col items-center">
                      <span className="font-bold text-lg">16/25</span>
                      <span className="text-xs text-gray-600">Focused Approach</span>
                    </div>
                  </td>
                  <td className="px-4 py-4 text-center">
                    <div className="flex flex-col items-center">
                      <span className="font-bold text-lg">13/25</span>
                      <span className="text-xs text-gray-600">Limited Filings</span>
                    </div>
                  </td>
                  <td className="px-4 py-4 text-center">
                    <div className="bg-orange-100 rounded-lg p-2">
                      <span className="font-bold text-xl text-orange-800">59/100</span>
                    </div>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
          
          {/* Legend */}
          <div className="p-6 bg-gray-50 border-t">
            <h4 className="font-semibold text-gray-800 mb-4">Digital AI Transformation Scorecard Legend</h4>
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <h5 className="font-medium text-gray-700 mb-3">Overall Score Ranges:</h5>
                <div className="space-y-2">
                  <div className="flex items-center">
                    <div className="w-4 h-4 bg-green-600 rounded mr-2"></div>
                    <span className="text-sm">Leaders (85-100): Comprehensive AI transformation</span>
                  </div>
                  <div className="flex items-center">
                    <div className="w-4 h-4 bg-blue-600 rounded mr-2"></div>
                    <span className="text-sm">Strong (70-84): Advanced digital initiatives</span>
                  </div>
                  <div className="flex items-center">
                    <div className="w-4 h-4 bg-yellow-600 rounded mr-2"></div>
                    <span className="text-sm">Moderate (60-79): Developing capabilities</span>
                  </div>
                  <div className="flex items-center">
                    <div className="w-4 h-4 bg-orange-600 rounded mr-2"></div>
                    <span className="text-sm">Emerging (50-69): Early-stage adoption</span>
                  </div>
                </div>
              </div>
              <div>
                <h5 className="font-medium text-gray-700 mb-3">Assessment Criteria (Each scored 1-25):</h5>
                <div className="space-y-1 text-sm text-gray-600">
                  <div>• Financial Investment in AI programs and digital transformation</div>
                  <div>• AI Talent & Hiring (leadership, teams, Chief Digital Officers)</div>
                  <div>• AI/Digital Partnerships & M&A activity and strategic alliances</div>
                  <div>• AI-Related Patent Filings and intellectual property development</div>
                </div>
              </div>
            </div>
            <div className="mt-4 p-3 bg-blue-50 rounded-lg">
              <p className="text-sm text-blue-800">
                <strong>Methodology:</strong> Assessment based on publicly available financial data, partnership announcements, 
                patent filings, and talent acquisition patterns from 2023-2024. Scores reflect relative positioning among 
                nine major pharmaceutical companies with market cap &gt; $100B.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
