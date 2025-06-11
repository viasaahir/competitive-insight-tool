import { Rocket, Handshake, Users, Database, Brain } from "lucide-react";

const recommendations = [
  {
    icon: Rocket,
    title: "Accelerate AI Integration",
    description: "Fast-track AI implementation across drug discovery and clinical trial operations to match Digital Disruptors' pace.",
    impact: "25-40% reduction in trial timelines",
    bgColor: "bg-white/10",
    hoverColor: "hover:bg-white/15",
    iconBg: "bg-cyan-500",
    impactBg: "bg-cyan-500/20",
    impactText: "text-cyan-200"
  },
  {
    icon: Handshake,
    title: "Strategic Tech Partnerships", 
    description: "Forge partnerships with OpenAI, Google DeepMind, and quantum computing companies for competitive advantage.",
    impact: "Access to cutting-edge AI capabilities",
    bgColor: "bg-white/10",
    hoverColor: "hover:bg-white/15",
    iconBg: "bg-emerald-500",
    impactBg: "bg-emerald-500/20",
    impactText: "text-emerald-200"
  },
  {
    icon: Users,
    title: "Patient-Centric AI Tools",
    description: "Develop AI-powered patient segmentation and recruitment tools similar to Sanofi's 'Muse' platform.",
    impact: "50% improvement in patient recruitment",
    bgColor: "bg-white/10",
    hoverColor: "hover:bg-white/15",
    iconBg: "bg-purple-500",
    impactBg: "bg-purple-500/20",
    impactText: "text-purple-200"
  },
  {
    icon: Database,
    title: "Unified Data Platform",
    description: "Implement comprehensive data integration solutions like Snowflake to unify clinical, genomic, and real-world evidence.",
    impact: "360° view of drug development pipeline",
    bgColor: "bg-white/10",
    hoverColor: "hover:bg-white/15", 
    iconBg: "bg-orange-500",
    impactBg: "bg-orange-500/20",
    impactText: "text-orange-200"
  },
  {
    icon: Brain,
    title: "Quantum Computing Investment",
    description: "Invest in quantum computing capabilities for molecular simulation and drug discovery like J&J's collaboration.",
    impact: "Revolutionary drug discovery acceleration",
    bgColor: "bg-white/10",
    hoverColor: "hover:bg-white/15",
    iconBg: "bg-pink-500",
    impactBg: "bg-pink-500/20",
    impactText: "text-pink-200"
  }
];

export default function Recommendations() {
  return (
    <section id="recommendations" className="py-20 bg-pharma-purple-900 text-white">
      <div className="max-w-6xl mx-auto px-6">
        <h2 className="text-4xl font-bold mb-4">Strategic Recommendations</h2>
        <p className="text-xl text-purple-200 mb-16">Actionable insights based on competitive intelligence analysis</p>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {recommendations.map((rec, index) => {
            const IconComponent = rec.icon;
            return (
              <div
                key={index}
                className={`${rec.bgColor} backdrop-blur-sm rounded-2xl p-8 ${rec.hoverColor} transition-colors`}
              >
                <div className={`w-12 h-12 ${rec.iconBg} rounded-xl mb-6 flex items-center justify-center`}>
                  <IconComponent className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-2xl font-bold mb-4">{rec.title}</h3>
                <p className="text-purple-100 mb-4">{rec.description}</p>
                <div className={`${rec.impactBg} rounded-lg p-4`}>
                  <p className={`text-sm font-medium ${rec.impactText}`}>Business Impact: {rec.impact}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
