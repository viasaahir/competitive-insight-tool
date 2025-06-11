import { useQuery } from "@tanstack/react-query";
import type { Company } from "@shared/schema";
import sanofiLogo from "@assets/sanofi_1749665625074.png";
import johnsonLogo from "@assets/Johnson_and_Johnson_Logo.svg_1749665625075.png";
import bayerLogo from "@assets/Bayer_1749665625075.png";
import novartisLogo from "@assets/Novartis-Logo.wine_1749665625076.png";
import pfizerLogo from "@assets/Pfizer_Logo_Color_RGB_1749665625077.png";

const performanceIndicators = {
  leading: {
    color: "bg-green-500",
    borderColor: "border-green-500",
    textColor: "text-green-700",
    bgLight: "bg-green-50",
    description: "Digital leaders with advanced AI/ML implementation and strategic tech partnerships"
  },
  middle: {
    color: "bg-blue-500", 
    borderColor: "border-blue-500",
    textColor: "text-blue-700",
    bgLight: "bg-blue-50",
    description: "Strong digital foundation with active transformation initiatives"
  },
  lagging: {
    color: "bg-yellow-500",
    borderColor: "border-yellow-500", 
    textColor: "text-yellow-700",
    bgLight: "bg-yellow-50",
    description: "Traditional approaches with emerging digital catch-up strategies"
  }
};

const getCompanyPerformance = (score: number) => {
  if (score >= 80) return "leading";
  if (score >= 65) return "middle";
  return "lagging";
};

const companyLogos: Record<string, { src?: string; color: string; initials: string }> = {
  "Roche": { color: "bg-red-500", initials: "R" },
  "Johnson & Johnson": { src: johnsonLogo, color: "bg-red-600", initials: "J&J" },
  "Bayer": { src: bayerLogo, color: "bg-green-600", initials: "B" },
  "Sanofi": { src: sanofiLogo, color: "bg-purple-600", initials: "S" },
  "Eli Lilly": { color: "bg-red-600", initials: "EL" },
  "Amgen": { color: "bg-blue-500", initials: "A" },
  "AstraZeneca": { color: "bg-purple-600", initials: "AZ" },
  "Merck": { color: "bg-blue-400", initials: "M" },
  "AbbVie": { color: "bg-teal-500", initials: "AV" },
  "Pfizer": { src: pfizerLogo, color: "bg-blue-600", initials: "P" },
  "Novartis": { src: novartisLogo, color: "bg-blue-600", initials: "N" },
  "Novo Nordisk": { color: "bg-green-400", initials: "NN" },
};

function PyramidTier({ 
  title, 
  tier, 
  companies, 
  description, 
  bgColor, 
  marginClass = "" 
}: {
  title: string;
  tier: string;
  companies: Company[];
  description: string;
  bgColor: string;
  marginClass?: string;
}) {
  return (
    <div className={`${bgColor} rounded-2xl p-6 text-white ${marginClass}`}>
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-2xl font-bold">{title}</h3>
        <div className="bg-white/20 rounded-full px-3 py-1 text-sm">{tier}</div>
      </div>
      <div className={`grid ${companies.length <= 3 ? 'grid-cols-3' : companies.length <= 4 ? 'grid-cols-4' : 'grid-cols-5'} gap-${companies.length <= 3 ? '4' : companies.length <= 4 ? '3' : '2'} mb-4`}>
        {companies.map((company) => {
          const logo = companyLogos[company.name] || { color: "bg-gray-500", initials: company.name.substring(0, 2) };
          return (
            <div key={company.id} className="bg-white/10 rounded-lg p-3 text-center">
              <div className={`w-${companies.length <= 3 ? '12 h-12' : companies.length <= 4 ? '10 h-10' : '8 h-8'} rounded-lg mx-auto mb-2 flex items-center justify-center`}>
                {logo.src ? (
                  <img 
                    src={logo.src} 
                    alt={`${company.name} logo`}
                    className={`w-${companies.length <= 3 ? '10 h-10' : companies.length <= 4 ? '8 h-8' : '6 h-6'} object-contain`}
                  />
                ) : (
                  <div className={`w-full h-full ${logo.color} rounded-lg flex items-center justify-center text-white font-bold text-${companies.length <= 3 ? 'sm' : 'xs'}`}>
                    {logo.initials}
                  </div>
                )}
              </div>
              <span className={`text-${companies.length <= 3 ? 'sm' : 'xs'}`}>{company.name}</span>
            </div>
          );
        })}
      </div>
      <p className="text-purple-100">{description}</p>
    </div>
  );
}

export default function DigitalTransformation() {
  const { data: companies = [], isLoading } = useQuery<Company[]>({
    queryKey: ["/api/companies"],
  });

  if (isLoading) {
    return (
      <section id="digital-transformation" className="section-padding bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="animate-pulse">
            <div className="h-8 bg-gray-300 rounded w-3/4 mb-4"></div>
            <div className="h-6 bg-gray-300 rounded w-1/2 mb-16"></div>
            <div className="bg-gray-300 rounded-3xl h-96"></div>
          </div>
        </div>
      </section>
    );
  }

  const disruptors = companies.filter(c => c.category === "disruptors");
  const integrators = companies.filter(c => c.category === "integrators");  
  const followers = companies.filter(c => c.category === "followers");

  return (
    <section id="digital-transformation" className="section-padding bg-white">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl font-bold text-[var(--pharma-purple-900)] mb-4">
          2024 Digital Pharma Dynamics: A Competitor Roundup
        </h2>
        <p className="text-xl text-gray-600 mb-8">
          Digital maturity positioning across pharmaceutical companies with clear performance indicators
        </p>

        {/* Performance Legend */}
        <div className="mb-12 bg-gray-50 rounded-lg p-6">
          <h3 className="text-lg font-semibold text-gray-800 mb-4 text-center">Digital Performance Indicators</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {Object.entries(performanceIndicators).map(([key, indicator]) => (
              <div key={key} className={`${indicator.bgLight} rounded-lg p-4 border-l-4 ${indicator.borderColor}`}>
                <div className="flex items-center mb-2">
                  <div className={`w-4 h-4 rounded-full ${indicator.color} mr-3`}></div>
                  <span className={`font-semibold capitalize ${indicator.textColor}`}>
                    {key === "leading" ? "Leading (80-100)" : key === "middle" ? "Performing (65-79)" : "Emerging (0-64)"}
                  </span>
                </div>
                <p className="text-sm text-gray-600">{indicator.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Digital Transformation Pyramid */}
        <div className="pharma-gradient-light rounded-3xl p-12">
          <div className="space-y-6">
            {/* Digital Disruptors (Top Tier) */}
            <PyramidTier
              title="Digital Disruptors"
              tier="Top Tier"
              companies={disruptors}
              description="like Roche, J&J, and Bayer are pioneering game-changing AI investments and redefining industry standards with visionary market disruption."
              bgColor="bg-[var(--pharma-purple-600)]"
            />

            {/* Digital Integrators (Middle Tier) */}
            <PyramidTier
              title="Digital Integrators"
              tier="Middle Tier"
              companies={integrators}
              description="such as Amgen and AstraZeneca are strengthening clinical trials with AI while scaling their digital operations and reinforcing their drug discovery pipelines."
              bgColor="bg-[var(--pharma-purple-400)]"
              marginClass="ml-8"
            />

            {/* Digital Followers (Bottom Tier) */}
            <PyramidTier
              title="Digital Followers"
              tier="Bottom Tier"
              companies={followers}
              description="like Novo Nordisk and AbbVie focus on targeted efforts like patient segmentation to stay in the game but do not show comprehensive efforts in drug discovery or clinical trial improvement."
              bgColor="bg-[var(--pharma-purple-200)] text-[var(--pharma-purple-900)]"
              marginClass="ml-16"
            />
          </div>
        </div>

        {/* Digital Segments Explanation */}
        <div className="mt-16 grid md:grid-cols-2 gap-8">
          <div className="bg-gray-50 rounded-2xl p-8">
            <h3 className="text-2xl font-bold text-[var(--pharma-purple-900)] mb-4">What makes Digital Disruptors ahead?</h3>
            <p className="text-gray-700 mb-6">
              Digital Disruptors like Roche, J&J, and Bayer are redefining the pharma landscape by leveraging AI to achieve clinical trial efficiency so seamless that they now wield "spare capacity" as a strategic advantage. Their ability to deploy disruptive AI tools while maintaining operational excellence puts them ahead of the curve.
            </p>
            
            <div className="space-y-6">
              <div>
                <h4 className="font-semibold text-[var(--pharma-purple-800)] mb-2">Drug Discovery:</h4>
                <p className="text-gray-600 text-sm mb-2">Leaders are disrupting drug discovery through strategic partnerships in quantum computing, generative AI, and computational platforms.</p>
                <p className="text-[var(--pharma-purple-600)] text-sm italic">Example: J&J is leveraging quantum computing by collaborating with Qubit Pharmaceuticals – accelerating the discovery process by solving complex molecular simulations more efficiently.</p>
              </div>
              
              <div>
                <h4 className="font-semibold text-[var(--pharma-purple-800)] mb-2">Clinical Trial Design:</h4>
                <p className="text-gray-600 text-sm mb-2">Leaders are leveraging advanced trial simulations and predictive analytics to optimize endpoint selection and feasibility.</p>
                <p className="text-[var(--pharma-purple-600)] text-sm italic">Example: Sanofi introduced 'Muse' in collaboration with OpenAI and Formation Bio, an AI-powered tool designed to expedite and optimize patient recruitment strategies for clinical trials. 'Muse' will be live in Q1 2025.</p>
              </div>
            </div>
          </div>

          <div className="space-y-6">
            <div className="bg-cyan-50 rounded-2xl p-6">
              <h4 className="font-semibold text-[var(--pharma-purple-800)] mb-2">Clinical Trial Operation:</h4>
              <p className="text-gray-600 text-sm mb-2">Leaders are driving operational efficiency through AI-powered recruitment tools and biomarker-based cohort identification</p>
              <p className="text-[var(--pharma-purple-600)] text-sm italic">Example: Bayer integrated Rad AI's generative AI solutions into its Calantic™ Digital Solutions platform. This collaboration focuses on improving radiology workflows.</p>
            </div>
            
            <div className="bg-emerald-50 rounded-2xl p-6">
              <h4 className="font-semibold text-[var(--pharma-purple-800)] mb-2">Patient Segmentation:</h4>
              <p className="text-gray-600 text-sm mb-2">Leaders are conducting personalized medicine initiatives effectively using large datasets and AI to identify nuanced patient cohorts for precision therapies.</p>
              <p className="text-[var(--pharma-purple-600)] text-sm italic">Example: Roche's Genentech partnered with Caris Life Sciences to utilize Caris' AI-based platform for identifying novel cancer targets and developing antibody-drug conjugates (ADCs).</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
