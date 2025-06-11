import { useQuery } from "@tanstack/react-query";
import type { Company } from "@shared/schema";
import { categoryColors } from "@/lib/data";

export default function DigitalTransformation() {
  const { data: companies, isLoading } = useQuery<Company[]>({
    queryKey: ["/api/companies"],
  });

  if (isLoading) {
    return (
      <section id="digital-transformation" className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-6">
          <div className="animate-pulse">
            <div className="h-8 bg-gray-200 rounded w-3/4 mb-4"></div>
            <div className="h-4 bg-gray-200 rounded w-1/2 mb-16"></div>
            <div className="bg-gray-200 rounded-3xl h-96"></div>
          </div>
        </div>
      </section>
    );
  }

  const disruptors = companies?.filter(c => c.category === "Digital Disruptors") || [];
  const integrators = companies?.filter(c => c.category === "Digital Integrators") || [];
  const followers = companies?.filter(c => c.category === "Digital Followers") || [];

  return (
    <section id="digital-transformation" className="py-20 bg-white">
      <div className="max-w-6xl mx-auto px-6">
        <h2 className="text-4xl font-bold text-pharma-purple-900 mb-4">
          2024 Digital Pharma Dynamics: A Competitor Roundup
        </h2>
        <p className="text-xl text-gray-600 mb-16">
          In 2024, pharma giants continue the race to embrace AI and digital innovation, however, not all are moving at the same pace in their Digital Transformation journey.
        </p>

        {/* Digital Transformation Pyramid */}
        <div className="bg-gradient-to-br from-purple-50 to-purple-50 rounded-3xl p-12">
          <div className="space-y-6">
            {/* Digital Disruptors (Top Tier) */}
            <div className="bg-pharma-purple-600 rounded-2xl p-6 text-white">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-2xl font-bold">Digital Disruptors</h3>
                <div className="bg-white/20 rounded-full px-3 py-1 text-sm">Top Tier</div>
              </div>
              <div className="grid grid-cols-3 gap-4 mb-4">
                {disruptors.slice(0, 3).map((company) => (
                  <div key={company.id} className="bg-white/10 rounded-lg p-4 text-center">
                    <div 
                      className="w-12 h-12 rounded-lg mx-auto mb-2"
                      style={{ backgroundColor: company.logo || '#6366f1' }}
                    ></div>
                    <span className="text-sm">{company.name}</span>
                  </div>
                ))}
              </div>
              <p className="text-purple-100">
                like Roche, J&J, and Bayer are pioneering game-changing AI investments and redefining industry standards with visionary market disruption.
              </p>
            </div>

            {/* Digital Integrators (Middle Tier) */}
            <div className="bg-pharma-purple-400 rounded-2xl p-6 text-white ml-8">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-2xl font-bold">Digital Integrators</h3>
                <div className="bg-white/20 rounded-full px-3 py-1 text-sm">Middle Tier</div>
              </div>
              <div className="grid grid-cols-4 gap-3 mb-4">
                {integrators.map((company) => (
                  <div key={company.id} className="bg-white/10 rounded-lg p-3 text-center">
                    <div 
                      className="w-10 h-10 rounded-lg mx-auto mb-1"
                      style={{ backgroundColor: company.logo || '#8b5cf6' }}
                    ></div>
                    <span className="text-xs">{company.name}</span>
                  </div>
                ))}
              </div>
              <p className="text-purple-100">
                such as Amgen and AstraZeneca are strengthening clinical trials with AI while scaling their digital operations and reinforcing their drug discovery pipelines.
              </p>
            </div>

            {/* Digital Followers (Bottom Tier) */}
            <div className="bg-pharma-purple-200 rounded-2xl p-6 text-pharma-purple-900 ml-16">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-2xl font-bold">Digital Followers</h3>
                <div className="bg-pharma-purple-300 rounded-full px-3 py-1 text-sm">Bottom Tier</div>
              </div>
              <div className="grid grid-cols-3 gap-2 mb-4">
                {followers.map((company) => (
                  <div key={company.id} className="bg-white rounded-lg p-2 text-center">
                    <div 
                      className="w-8 h-8 rounded-lg mx-auto mb-1"
                      style={{ backgroundColor: company.logo || '#a855f7' }}
                    ></div>
                    <span className="text-xs">{company.name}</span>
                  </div>
                ))}
              </div>
              <p className="text-pharma-purple-700">
                like Novo Nordisk and AbbVie focus on targeted efforts like patient segmentation to stay in the game but do not show comprehensive efforts in drug discovery or clinical trial improvement.
              </p>
            </div>
          </div>
        </div>

        {/* Digital Segments Explanation */}
        <div className="mt-16 grid md:grid-cols-2 gap-8">
          <div className="bg-gray-50 rounded-2xl p-8">
            <h3 className="text-2xl font-bold text-pharma-purple-900 mb-4">What makes Digital Disruptors ahead?</h3>
            <p className="text-gray-700 mb-6">
              Digital Disruptors like Roche, J&J, and Bayer are redefining the pharma landscape by leveraging AI to achieve clinical trial efficiency so seamless that they now wield "spare capacity" as a strategic advantage. Their ability to deploy disruptive AI tools while maintaining operational excellence puts them ahead of the curve.
            </p>
            
            <div className="space-y-6">
              <div>
                <h4 className="font-semibold text-pharma-purple-800 mb-2">Drug Discovery:</h4>
                <p className="text-gray-600 text-sm mb-2">Leaders are disrupting drug discovery through strategic partnerships in quantum computing, generative AI, and computational platforms.</p>
                <p className="text-pharma-purple-600 text-sm italic">Example: J&J is leveraging quantum computing by collaborating with Qubit Pharmaceuticals – accelerating the discovery process by solving complex molecular simulations more efficiently.</p>
              </div>
              
              <div>
                <h4 className="font-semibold text-pharma-purple-800 mb-2">Clinical Trial Design:</h4>
                <p className="text-gray-600 text-sm mb-2">Leaders are leveraging advanced trial simulations and predictive analytics to optimize endpoint selection and feasibility.</p>
                <p className="text-pharma-purple-600 text-sm italic">Example: Sanofi introduced 'Muse' in collaboration with OpenAI and Formation Bio, an AI-powered tool designed to expedite and optimize patient recruitment strategies for clinical trials. 'Muse' will be live in Q1 2025.</p>
              </div>
            </div>
          </div>

          <div className="space-y-6">
            <div className="bg-cyan-50 rounded-2xl p-6">
              <h4 className="font-semibold text-pharma-purple-800 mb-2">Clinical Trial Operation:</h4>
              <p className="text-gray-600 text-sm mb-2">Leaders are driving operational efficiency through AI-powered recruitment tools and biomarker-based cohort identification</p>
              <p className="text-pharma-purple-600 text-sm italic">Example: Bayer integrated Rad AI's generative AI solutions into its Calantic™ Digital Solutions platform. This collaboration focuses on improving radiology workflows.</p>
            </div>
            
            <div className="bg-emerald-50 rounded-2xl p-6">
              <h4 className="font-semibold text-pharma-purple-800 mb-2">Patient Segmentation:</h4>
              <p className="text-gray-600 text-sm mb-2">Leaders are conducting personalized medicine initiatives effectively using large datasets and AI to identify nuanced patient cohorts for precision therapies.</p>
              <p className="text-pharma-purple-600 text-sm italic">Example: Roche's Genentech partnered with Caris Life Sciences to utilize Caris' AI-based platform for identifying novel cancer targets and developing antibody-drug conjugates (ADCs).</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
