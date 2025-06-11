import React, { useState, useMemo } from "react";
import { useQuery } from "@tanstack/react-query";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, Legend } from "recharts";
import { Filter, TrendingUp, Award, Building2 } from "lucide-react";
import type { Company } from "@shared/schema";

// Digital AI Transformation Scorecard Data
const scorecardData = [
  {
    company: "Roche",
    financialInvestment: 25,
    aiTalent: 23,
    partnerships: 25,
    patents: 22,
    overallScore: 95,
    category: "Leaders",
    investmentAmount: "$2.2B+",
    keyPartnership: "Flatiron ($1.9B)",
    patentGrowth: "+104%"
  },
  {
    company: "Sanofi", 
    financialInvestment: 25,
    aiTalent: 20,
    partnerships: 25,
    patents: 20,
    overallScore: 90,
    category: "Leaders",
    investmentAmount: "$300M+",
    keyPartnership: "Owkin ($180M)",
    patentGrowth: "Accelerating"
  },
  {
    company: "Novartis",
    financialInvestment: 24,
    aiTalent: 22,
    partnerships: 24,
    patents: 18,
    overallScore: 88,
    category: "Leaders",
    investmentAmount: "$500M+",
    keyPartnership: "Microsoft AI Lab",
    patentGrowth: "Steady"
  },
  {
    company: "Johnson & Johnson",
    financialInvestment: 22,
    aiTalent: 23,
    partnerships: 22,
    patents: 18,
    overallScore: 85,
    category: "Strong",
    investmentAmount: "Multi-faceted",
    keyPartnership: "NVIDIA",
    patentGrowth: "Moderate"
  },
  {
    company: "AstraZeneca",
    financialInvestment: 21,
    aiTalent: 20,
    partnerships: 23,
    patents: 17,
    overallScore: 81,
    category: "Strong",
    investmentAmount: "High",
    keyPartnership: "BenevolentAI",
    patentGrowth: "Selective"
  },
  {
    company: "Pfizer",
    financialInvestment: 20,
    aiTalent: 18,
    partnerships: 19,
    patents: 16,
    overallScore: 73,
    category: "Moderate",
    investmentAmount: "Medium-High",
    keyPartnership: "XtalPi",
    patentGrowth: "Selective"
  },
  {
    company: "Bayer",
    financialInvestment: 19,
    aiTalent: 17,
    partnerships: 21,
    patents: 14,
    overallScore: 71,
    category: "Moderate",
    investmentAmount: "Medium-High",
    keyPartnership: "Recursion ($50M)",
    patentGrowth: "Limited"
  },
  {
    company: "Merck & Co.",
    financialInvestment: 17,
    aiTalent: 16,
    partnerships: 18,
    patents: 15,
    overallScore: 66,
    category: "Moderate",
    investmentAmount: "Medium",
    keyPartnership: "Absci ($610M)",
    patentGrowth: "Conservative"
  },
  {
    company: "AbbVie",
    financialInvestment: 15,
    aiTalent: 15,
    partnerships: 16,
    patents: 13,
    overallScore: 59,
    category: "Emerging",
    investmentAmount: "Medium-Low",
    keyPartnership: "Focused approach",
    patentGrowth: "Limited"
  }
];

const getScoreColor = (score: number) => {
  if (score >= 85) return "text-green-600 bg-green-50";
  if (score >= 70) return "text-blue-600 bg-blue-50";
  if (score >= 60) return "text-yellow-600 bg-yellow-50";
  return "text-orange-600 bg-orange-50";
};

const getCategoryColor = (category: string) => {
  switch (category) {
    case "Leaders": return "#22c55e";
    case "Strong": return "#3b82f6";
    case "Moderate": return "#eab308";
    case "Emerging": return "#f97316";
    default: return "#6b7280";
  }
};

export default function MaturityAssessment() {
  const [scoreFilter, setScoreFilter] = useState("");
  const [companyFilter, setCompanyFilter] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("");
  const [subcategoryFilter, setSubcategoryFilter] = useState("");
  const [searchQuery, setSearchQuery] = useState("");

  const { data: companies = [], isLoading } = useQuery<Company[]>({
    queryKey: ["/api/companies"],
  });

  // Filter and process data
  const filteredData = useMemo(() => {
    return scorecardData.filter(item => {
      const matchesSearch = !searchQuery || 
        item.company.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.keyPartnership.toLowerCase().includes(searchQuery.toLowerCase());
      
      const matchesScore = !scoreFilter || scoreFilter === "all" ||
        (scoreFilter === "leaders" && item.overallScore >= 85) ||
        (scoreFilter === "strong" && item.overallScore >= 70 && item.overallScore < 85) ||
        (scoreFilter === "moderate" && item.overallScore >= 60 && item.overallScore < 70) ||
        (scoreFilter === "emerging" && item.overallScore < 60);
      
      const matchesCategory = !categoryFilter || categoryFilter === "all" || item.category.toLowerCase() === categoryFilter;
      
      const matchesCompany = !companyFilter || companyFilter === "all" || item.company === companyFilter;
      
      const matchesSubcategory = !subcategoryFilter || subcategoryFilter === "all" ||
        (subcategoryFilter === "investment" && item.financialInvestment >= 20) ||
        (subcategoryFilter === "talent" && item.aiTalent >= 20) ||
        (subcategoryFilter === "partnerships" && item.partnerships >= 20) ||
        (subcategoryFilter === "patents" && item.patents >= 18);
      
      return matchesSearch && matchesScore && matchesCategory && matchesCompany && matchesSubcategory;
    });
  }, [searchQuery, scoreFilter, categoryFilter, companyFilter, subcategoryFilter]);

  // Prepare chart data
  const chartData = filteredData.map(item => ({
    name: item.company,
    overall: item.overallScore,
    investment: item.financialInvestment,
    talent: item.aiTalent,
    partnerships: item.partnerships,
    patents: item.patents,
    category: item.category
  }));

  const categoryDistribution = scorecardData.reduce((acc, item) => {
    acc[item.category] = (acc[item.category] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);

  const pieData = Object.entries(categoryDistribution).map(([category, count]) => ({
    name: category,
    value: count,
    color: getCategoryColor(category)
  }));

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

  return (
    <section id="maturity-assessment" className="section-padding bg-gray-50">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-4xl font-bold text-[var(--pharma-purple-900)] mb-4">
          Overall 2024 Digital Maturity and 2025 External Digital Initiatives Trend Evaluation of Large-Cap Pharmaceuticals Companies
        </h2>
        <p className="text-xl text-gray-600 mb-12">Executive dashboard with interactive visualizations and comprehensive filtering</p>

        {/* Executive Summary Cards */}
        <div className="grid md:grid-cols-4 gap-6 mb-8">
          <div className="bg-white rounded-xl p-6 shadow-lg border-l-4 border-green-500">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Average Score</p>
                <p className="text-3xl font-bold text-green-600">{Math.round(scorecardData.reduce((sum, item) => sum + item.overallScore, 0) / scorecardData.length)}/100</p>
              </div>
              <Award className="h-8 w-8 text-green-500" />
            </div>
          </div>
          <div className="bg-white rounded-xl p-6 shadow-lg border-l-4 border-blue-500">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Leaders</p>
                <p className="text-3xl font-bold text-blue-600">{scorecardData.filter(item => item.overallScore >= 85).length}</p>
              </div>
              <TrendingUp className="h-8 w-8 text-blue-500" />
            </div>
          </div>
          <div className="bg-white rounded-xl p-6 shadow-lg border-l-4 border-yellow-500">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Developing</p>
                <p className="text-3xl font-bold text-yellow-600">{scorecardData.filter(item => item.overallScore >= 60 && item.overallScore < 85).length}</p>
              </div>
              <Building2 className="h-8 w-8 text-yellow-500" />
            </div>
          </div>
          <div className="bg-white rounded-xl p-6 shadow-lg border-l-4 border-orange-500">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Emerging</p>
                <p className="text-3xl font-bold text-orange-600">{scorecardData.filter(item => item.overallScore < 60).length}</p>
              </div>
              <Filter className="h-8 w-8 text-orange-500" />
            </div>
          </div>
        </div>

        {/* Advanced Filter Controls */}
        <div className="bg-white rounded-xl p-6 shadow-lg mb-8">
          <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center">
            <Filter className="h-5 w-5 mr-2 text-[var(--pharma-purple-600)]" />
            Executive Filters & Search
          </h3>
          <div className="grid md:grid-cols-3 lg:grid-cols-6 gap-4">
            <Input
              placeholder="Search companies..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="md:col-span-2"
            />
            <Select value={scoreFilter} onValueChange={setScoreFilter}>
              <SelectTrigger>
                <SelectValue placeholder="Score Range" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Scores</SelectItem>
                <SelectItem value="leaders">Leaders (85-100)</SelectItem>
                <SelectItem value="strong">Strong (70-84)</SelectItem>
                <SelectItem value="moderate">Moderate (60-79)</SelectItem>
                <SelectItem value="emerging">Emerging (50-69)</SelectItem>
              </SelectContent>
            </Select>
            <Select value={categoryFilter} onValueChange={setCategoryFilter}>
              <SelectTrigger>
                <SelectValue placeholder="Category" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Categories</SelectItem>
                <SelectItem value="leaders">Leaders</SelectItem>
                <SelectItem value="strong">Strong</SelectItem>
                <SelectItem value="moderate">Moderate</SelectItem>
                <SelectItem value="emerging">Emerging</SelectItem>
              </SelectContent>
            </Select>
            <Select value={companyFilter} onValueChange={setCompanyFilter}>
              <SelectTrigger>
                <SelectValue placeholder="Company" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Companies</SelectItem>
                {scorecardData.map(item => (
                  <SelectItem key={item.company} value={item.company}>{item.company}</SelectItem>
                ))}
              </SelectContent>
            </Select>
            <Select value={subcategoryFilter} onValueChange={setSubcategoryFilter}>
              <SelectTrigger>
                <SelectValue placeholder="Subcategory" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Subcategories</SelectItem>
                <SelectItem value="investment">High Investment (20+)</SelectItem>
                <SelectItem value="talent">Strong Talent (20+)</SelectItem>
                <SelectItem value="partnerships">Active Partnerships (20+)</SelectItem>
                <SelectItem value="patents">Patent Leaders (18+)</SelectItem>
              </SelectContent>
            </Select>
          </div>
          {(searchQuery || scoreFilter || categoryFilter || companyFilter || subcategoryFilter) && (
            <div className="flex items-center gap-2 mt-4">
              <span className="text-sm text-gray-600">Active filters:</span>
              {searchQuery && <Badge variant="secondary">Search: {searchQuery}</Badge>}
              {scoreFilter && <Badge variant="secondary">Score: {scoreFilter}</Badge>}
              {categoryFilter && <Badge variant="secondary">Category: {categoryFilter}</Badge>}
              {companyFilter && <Badge variant="secondary">Company: {companyFilter}</Badge>}
              {subcategoryFilter && <Badge variant="secondary">Subcategory: {subcategoryFilter}</Badge>}
              <button 
                onClick={() => {
                  setSearchQuery("");
                  setScoreFilter("");
                  setCategoryFilter("");
                  setCompanyFilter("");
                  setSubcategoryFilter("");
                }}
                className="text-sm text-[var(--pharma-purple-600)] hover:underline ml-2"
              >
                Clear all
              </button>
            </div>
          )}
        </div>

        {/* Visualization Dashboard */}
        <div className="grid lg:grid-cols-3 gap-8 mb-8">
          {/* Overall Scores Bar Chart */}
          <div className="lg:col-span-2 bg-white rounded-xl p-6 shadow-lg">
            <h3 className="text-lg font-semibold text-gray-800 mb-4">Overall Digital AI Transformation Scores</h3>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" angle={-45} textAnchor="end" height={80} />
                <YAxis />
                <Tooltip formatter={(value, name) => [value, name === 'overall' ? 'Overall Score' : name]} />
                <Bar dataKey="overall" fill="#8b5cf6" />
              </BarChart>
            </ResponsiveContainer>
          </div>

          {/* Category Distribution Pie Chart */}
          <div className="bg-white rounded-xl p-6 shadow-lg">
            <h3 className="text-lg font-semibold text-gray-800 mb-4">Category Distribution</h3>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={pieData}
                  dataKey="value"
                  nameKey="name"
                  cx="50%"
                  cy="50%"
                  outerRadius={80}
                  label={({ name, value }) => `${name}: ${value}`}
                >
                  {pieData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Detailed Performance Matrix */}
        <div className="bg-white rounded-xl shadow-lg overflow-hidden mb-8">
          <div className="p-6 bg-[var(--pharma-purple-600)] text-white">
            <h3 className="text-xl font-semibold">Detailed Performance Matrix ({filteredData.length} companies)</h3>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-4 text-left font-semibold text-gray-900">Company</th>
                  <th className="px-4 py-4 text-center font-semibold text-gray-900">Overall Score</th>
                  <th className="px-4 py-4 text-center font-semibold text-gray-900">Financial Investment</th>
                  <th className="px-4 py-4 text-center font-semibold text-gray-900">AI Talent</th>
                  <th className="px-4 py-4 text-center font-semibold text-gray-900">Partnerships</th>
                  <th className="px-4 py-4 text-center font-semibold text-gray-900">Patents</th>
                  <th className="px-4 py-4 text-center font-semibold text-gray-900">Key Partnership</th>
                </tr>
              </thead>
              <tbody>
                {filteredData.map((item, index) => (
                  <tr key={item.company} className={`border-b hover:bg-gray-50 transition-colors ${index % 2 === 0 ? 'bg-white' : 'bg-gray-25'}`}>
                    <td className="px-6 py-4">
                      <div className="flex items-center">
                        <div className={`w-3 h-3 rounded-full mr-3`} style={{ backgroundColor: getCategoryColor(item.category) }}></div>
                        <div>
                          <div className="font-medium text-gray-900">{item.company}</div>
                          <div className="text-sm text-gray-500">{item.category}</div>
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-4 text-center">
                      <div className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-semibold ${getScoreColor(item.overallScore)}`}>
                        {item.overallScore}/100
                      </div>
                    </td>
                    <td className="px-4 py-4 text-center">
                      <div className="space-y-1">
                        <Progress value={(item.financialInvestment / 25) * 100} className="h-2" />
                        <span className="text-sm font-medium">{item.financialInvestment}/25</span>
                        <div className="text-xs text-gray-500">{item.investmentAmount}</div>
                      </div>
                    </td>
                    <td className="px-4 py-4 text-center">
                      <div className="space-y-1">
                        <Progress value={(item.aiTalent / 25) * 100} className="h-2" />
                        <span className="text-sm font-medium">{item.aiTalent}/25</span>
                      </div>
                    </td>
                    <td className="px-4 py-4 text-center">
                      <div className="space-y-1">
                        <Progress value={(item.partnerships / 25) * 100} className="h-2" />
                        <span className="text-sm font-medium">{item.partnerships}/25</span>
                      </div>
                    </td>
                    <td className="px-4 py-4 text-center">
                      <div className="space-y-1">
                        <Progress value={(item.patents / 25) * 100} className="h-2" />
                        <span className="text-sm font-medium">{item.patents}/25</span>
                        <div className="text-xs text-gray-500">{item.patentGrowth}</div>
                      </div>
                    </td>
                    <td className="px-4 py-4 text-center">
                      <div className="text-sm font-medium text-gray-900">{item.keyPartnership}</div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Executive Insights & Legend */}
        <div className="grid md:grid-cols-2 gap-8">
          <div className="bg-white rounded-xl p-6 shadow-lg">
            <h3 className="text-lg font-semibold text-gray-800 mb-4">Executive Insights</h3>
            <div className="space-y-4">
              <div className="p-4 bg-green-50 rounded-lg border-l-4 border-green-500">
                <h4 className="font-semibold text-green-800">Top Performers</h4>
                <p className="text-sm text-green-700">Roche, Sanofi, and Novartis lead with comprehensive AI strategies and significant investments.</p>
              </div>
              <div className="p-4 bg-blue-50 rounded-lg border-l-4 border-blue-500">
                <h4 className="font-semibold text-blue-800">Investment Leaders</h4>
                <p className="text-sm text-blue-700">Total industry investment exceeds $5B+ with focus on strategic partnerships and acquisitions.</p>
              </div>
              <div className="p-4 bg-yellow-50 rounded-lg border-l-4 border-yellow-500">
                <h4 className="font-semibold text-yellow-800">Growth Opportunities</h4>
                <p className="text-sm text-yellow-700">Patent filing acceleration and talent acquisition remain key competitive advantages.</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl p-6 shadow-lg">
            <h3 className="text-lg font-semibold text-gray-800 mb-4">Assessment Methodology</h3>
            <div className="space-y-3">
              <div className="flex items-center">
                <div className="w-4 h-4 bg-green-500 rounded mr-3"></div>
                <span className="text-sm">Leaders (85-100): Comprehensive AI transformation with significant investments</span>
              </div>
              <div className="flex items-center">
                <div className="w-4 h-4 bg-blue-500 rounded mr-3"></div>
                <span className="text-sm">Strong (70-84): Advanced digital initiatives with strategic focus</span>
              </div>
              <div className="flex items-center">
                <div className="w-4 h-4 bg-yellow-500 rounded mr-3"></div>
                <span className="text-sm">Moderate (60-79): Developing capabilities with targeted investments</span>
              </div>
              <div className="flex items-center">
                <div className="w-4 h-4 bg-orange-500 rounded mr-3"></div>
                <span className="text-sm">Emerging (50-69): Early-stage adoption with foundational initiatives</span>
              </div>
            </div>
            <div className="mt-4 p-3 bg-gray-50 rounded-lg">
              <p className="text-xs text-gray-600">
                <strong>Data Sources:</strong> Public financial filings, partnership announcements, patent databases, and talent acquisition reports (2023-2024)
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}