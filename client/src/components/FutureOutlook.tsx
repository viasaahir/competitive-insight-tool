import { outlookPredictions, emergingTrends } from "@/lib/data";
import { Circle } from "lucide-react";

export default function FutureOutlook() {
  const timeframes = Object.keys(outlookPredictions) as Array<keyof typeof outlookPredictions>;
  
  const getTimeframeColor = (timeframe: string) => {
    if (timeframe.includes("Q1-Q2")) return "from-blue-50 to-indigo-50";
    if (timeframe.includes("Q3-Q4")) return "from-purple-50 to-pink-50"; 
    return "from-emerald-50 to-cyan-50";
  };

  const getPredictionColor = (timeframe: string) => {
    if (timeframe.includes("Q1-Q2")) return "text-blue-500";
    if (timeframe.includes("Q3-Q4")) return "text-purple-500";
    return "text-emerald-500";
  };

  return (
    <section id="outlook" className="py-20 bg-white">
      <div className="max-w-6xl mx-auto px-6">
        <h2 className="text-4xl font-bold text-pharma-purple-900 mb-4">Future Outlook</h2>
        <p className="text-xl text-gray-600 mb-16">
          Predictions and emerging trends for the next 12-18 months in digital pharma
        </p>

        <div className="grid md:grid-cols-3 gap-8 mb-16">
          {timeframes.map((timeframe) => (
            <div
              key={timeframe}
              className={`bg-gradient-to-br ${getTimeframeColor(timeframe)} rounded-2xl p-8`}
            >
              <h3 className="text-2xl font-bold text-pharma-purple-900 mb-6">{timeframe}</h3>
              <ul className="space-y-4">
                {outlookPredictions[timeframe].map((prediction, index) => (
                  <li key={index} className="flex items-start">
                    <Circle className={`w-3 h-3 ${getPredictionColor(timeframe)} mt-2 mr-3 flex-shrink-0`} fill="currentColor" />
                    <span className="text-gray-700">{prediction}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Emerging Technology Trends */}
        <div className="bg-gradient-to-r from-pharma-purple-600 to-purple-600 rounded-3xl p-12 text-white">
          <h3 className="text-3xl font-bold mb-8 text-center">Emerging Technology Trends to Watch</h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {emergingTrends.map((trend, index) => (
              <div key={index} className="text-center">
                <div className="w-16 h-16 bg-white/20 rounded-full mx-auto mb-4 flex items-center justify-center">
                  <i className={`${trend.icon} text-2xl`}></i>
                </div>
                <h4 className="font-bold mb-2">{trend.title}</h4>
                <p className="text-sm text-purple-100">{trend.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
