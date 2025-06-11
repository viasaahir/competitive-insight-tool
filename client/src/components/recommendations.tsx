import { Rocket, Handshake, Users, Database, Brain } from "lucide-react";

const recommendationsData = [
  {
    id: 1,
    title: "Accelerate AI Integration",
    description: "Fast-track AI implementation across drug discovery and clinical trial operations to match Digital Disruptors' pace.",
    businessImpact: "25-40% reduction in trial timelines",
    priority: "high",
    icon: "rocket",
    color: "bg-cyan-500"
  },
  {
    id: 2,
    title: "Strategic Tech Partnerships",
    description: "Forge partnerships with OpenAI, Google DeepMind, and quantum computing companies for competitive advantage.",
    businessImpact: "Access to cutting-edge AI capabilities",
    priority: "high", 
    icon: "handshake",
    color: "bg-emerald-500"
  },
  {
    id: 3,
    title: "Patient-Centric AI Tools",
    description: "Develop AI-powered patient segmentation and recruitment tools similar to Sanofi's 'Muse' platform.",
    businessImpact: "50% improvement in patient recruitment",
    priority: "high",
    icon: "users",
    color: "bg-purple-500"
  },
  {
    id: 4,
    title: "Unified Data Platform",
    description: "Implement comprehensive data integration solutions like Snowflake to unify clinical, genomic, and real-world evidence.",
    businessImpact: "360° view of drug development pipeline",
    priority: "medium",
    icon: "database",
    color: "bg-orange-500"
  },
  {
    id: 5,
    title: "Quantum Computing Investment",
    description: "Invest in quantum computing capabilities for molecular simulation and drug discovery like J&J's collaboration.",
    businessImpact: "Revolutionary drug discovery acceleration",
    priority: "medium",
    icon: "brain",
    color: "bg-pink-500"
  }
];

const getIcon = (iconName: string) => {
  switch (iconName) {
    case "rocket":
      return <Rocket size={20} className="text-white" />;
    case "handshake":
      return <Handshake size={20} className="text-white" />;
    case "users":
      return <Users size={20} className="text-white" />;
    case "database":
      return <Database size={20} className="text-white" />;
    case "brain":
      return <Brain size={20} className="text-white" />;
    default:
      return <Rocket size={20} className="text-white" />;
  }
};

const getImpactColor = (iconName: string) => {
  switch (iconName) {
    case "rocket":
      return "bg-cyan-500/20 text-cyan-200";
    case "handshake":
      return "bg-emerald-500/20 text-emerald-200";
    case "users":
      return "bg-purple-500/20 text-purple-200";
    case "database":
      return "bg-orange-500/20 text-orange-200";
    case "brain":
      return "bg-pink-500/20 text-pink-200";
    default:
      return "bg-cyan-500/20 text-cyan-200";
  }
};

function RecommendationCard({ recommendation }: { recommendation: typeof recommendationsData[0] }) {
  return (
    <div className="glass-effect rounded-2xl p-8 hover:bg-white/15 transition-colors interactive-hover">
      <div className={`w-12 h-12 ${recommendation.color} rounded-xl mb-6 flex items-center justify-center`}>
        {getIcon(recommendation.icon)}
      </div>
      <h3 className="text-2xl font-bold mb-4">{recommendation.title}</h3>
      <p className="text-purple-100 mb-4">{recommendation.description}</p>
      <div className={`${getImpactColor(recommendation.icon)} rounded-lg p-4`}>
        <p className="text-sm font-medium">Business Impact: {recommendation.businessImpact}</p>
      </div>
    </div>
  );
}

export default function Recommendations() {
  return (
    <section id="recommendations" className="section-padding bg-[var(--pharma-purple-900)] text-white">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl font-bold mb-4">Strategic Recommendations</h2>
        <p className="text-xl text-purple-200 mb-16">Actionable insights based on competitive intelligence analysis</p>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {recommendationsData.map((recommendation) => (
            <RecommendationCard key={recommendation.id} recommendation={recommendation} />
          ))}
        </div>
      </div>
    </section>
  );
}
