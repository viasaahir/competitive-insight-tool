import { useState } from "react";
import { Search, Sparkles, TrendingUp, Building2, Users, Lightbulb, FileText } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

const suggestions = [
  {
    icon: <FileText className="w-4 h-4" />,
    text: "Executive Summary",
    summary: "Comprehensive overview of pharmaceutical industry digital transformation, AI investments, maturity rankings, and strategic outlook."
  },
  {
    icon: <Building2 className="w-4 h-4" />,
    text: "Tech Giants position in pharma investments",
    summary: "Google leads with AI-driven drug discovery platforms, Microsoft focuses on cloud infrastructure for clinical trials, and OpenAI provides language models for research automation. Combined investment exceeds $2.3B in Q4 2024."
  },
  {
    icon: <TrendingUp className="w-4 h-4" />,
    text: "Digital maturity leaders vs laggards",
    summary: "Roche (85/100) and Novartis (82/100) lead digital transformation with AI-first approaches. Traditional players like GSK (58/100) are accelerating catch-up strategies through strategic partnerships."
  },
  {
    icon: <Users className="w-4 h-4" />,
    text: "Key partnerships and acquisitions trend",
    summary: "Q4 2024 saw $1.8B in digital health acquisitions. Roche-Caris partnership focuses on precision oncology, while Sanofi's AI collaborations target rare disease discovery with 40% faster timelines."
  },
  {
    icon: <Lightbulb className="w-4 h-4" />,
    text: "Emerging technologies impact",
    summary: "Quantum computing shows 3x acceleration in molecular simulation. Real-world evidence platforms reduce trial costs by 25%. Digital therapeutics market expected to reach $32B by 2026."
  }
];

export default function AISummaryBar() {
  const [query, setQuery] = useState("");
  const [selectedSuggestion, setSelectedSuggestion] = useState<typeof suggestions[0] | null>(null);
  const [isSearching, setIsSearching] = useState(false);

  const handleSuggestionClick = async (suggestion: typeof suggestions[0]) => {
    setQuery(suggestion.text);
    setIsSearching(true);
    
    try {
      const response = await fetch('/api/ai-insights', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ query: suggestion.text }),
      });

      if (response.ok) {
        const data = await response.json();
        setSelectedSuggestion({
          text: suggestion.text,
          summary: data.response,
          icon: suggestion.icon
        });
      } else {
        setSelectedSuggestion(suggestion);
      }
    } catch (error) {
      setSelectedSuggestion(suggestion);
    }
    setIsSearching(false);
  };

  const handleSearch = async () => {
    if (!query.trim()) return;
    
    setIsSearching(true);
    try {
      const response = await fetch('/api/ai-insights', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ query: query.trim() }),
      });

      if (response.ok) {
        const data = await response.json();
        setSelectedSuggestion({
          text: query,
          summary: data.response,
          icon: <Search className="w-4 h-4" />
        });
      } else {
        setSelectedSuggestion({
          text: query,
          summary: "Unable to process your query at this time. Please try asking about company rankings, partnerships, investment trends, or digital transformation scores.",
          icon: <Search className="w-4 h-4" />
        });
      }
    } catch (error) {
      setSelectedSuggestion({
        text: query,
        summary: "Error processing your query. Please try asking about company rankings, partnerships, investment trends, or digital transformation scores.",
        icon: <Search className="w-4 h-4" />
      });
    }
    setIsSearching(false);
  };

  return (
    <section className="bg-gradient-to-r from-purple-50 to-blue-50 py-8 border-b">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-6">
          <div className="flex items-center justify-center mb-3">
            <Sparkles className="w-6 h-6 text-purple-600 mr-2" />
            <h2 className="text-3xl font-bold text-purple-600">
              <span className="font-black">A</span>sk<span className="font-black">I</span>nsight
            </h2>
          </div>
          <p className="text-gray-600">What would you like to know?</p>
        </div>

        {/* Search Bar */}
        <div className="flex gap-3 mb-6 max-w-2xl mx-auto">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            <Input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Ask about trends, companies, technologies..."
              className="pl-10 py-3 text-lg"
              onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
            />
          </div>
          <Button 
            onClick={handleSearch}
            disabled={!query.trim() || isSearching}
            className="px-6 py-3 bg-purple-600 hover:bg-purple-700"
          >
            {isSearching ? "Analyzing..." : "Ask AI"}
          </Button>
        </div>

        {/* Suggestions */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
          {suggestions.map((suggestion, index) => (
            <button
              key={index}
              onClick={() => handleSuggestionClick(suggestion)}
              className="p-4 bg-white rounded-lg border border-gray-200 hover:border-purple-300 hover:shadow-md transition-all duration-200 text-left group"
            >
              <div className="flex items-center mb-2">
                <div className="text-purple-600 group-hover:text-purple-700">
                  {suggestion.icon}
                </div>
                <span className="ml-2 text-sm font-medium text-gray-700 group-hover:text-purple-700">
                  {suggestion.text}
                </span>
              </div>
              <p className="text-sm text-gray-600 group-hover:text-gray-800">
                Explore more
              </p>
            </button>
          ))}
        </div>

        {/* AI Response */}
        {selectedSuggestion && (
          <div className="bg-white rounded-lg border border-purple-200 p-6 shadow-sm">
            <div className="flex items-start gap-3">
              <div className="bg-purple-100 p-2 rounded-lg">
                <Sparkles className="w-5 h-5 text-purple-600" />
              </div>
              <div className="flex-1">
                <h3 className="font-semibold text-gray-800 mb-2">
                  AI Summary: {selectedSuggestion.text}
                </h3>
                <p className="text-gray-700 leading-relaxed">
                  {selectedSuggestion.summary}
                </p>
                <div className="mt-4 text-xs text-gray-500">
                  Generated from report data • {new Date().toLocaleDateString()}
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}