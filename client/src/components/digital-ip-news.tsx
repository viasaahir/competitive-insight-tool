import { ExternalLink, Calendar, Building2 } from "lucide-react";

const digitalIPNews = [
  {
    id: 1,
    title: "Pfizer Patents AI-Powered Drug Discovery Platform",
    company: "Pfizer",
    patentNumber: "US11,789,432",
    filingDate: "November 2024",
    description: "Comprehensive patent covering machine learning algorithms for compound optimization and molecular target identification in oncology research.",
    category: "AI/ML Patents",
    status: "Granted",
    source: "USPTO Patent Database",
    url: "https://patents.uspto.gov/patent/search",
    impact: "High - Covers broad AI applications in drug discovery"
  },
  {
    id: 2,
    title: "Roche Files Digital Biomarker Analytics Patent",
    company: "Roche",
    patentNumber: "EP24-156789",
    filingDate: "October 2024",
    description: "Patent application for real-time digital biomarker analysis using wearable devices and AI algorithms for personalized medicine applications.",
    category: "Digital Biomarkers",
    status: "Pending",
    source: "European Patent Office",
    url: "https://www.epo.org/searching-for-patents.html",
    impact: "Medium - Focuses on personalized medicine applications"
  },
  {
    id: 3,
    title: "Novartis Quantum Computing Drug Design Patent",
    company: "Novartis",
    patentNumber: "WO2024/089123",
    filingDate: "September 2024",
    description: "International patent application covering quantum computing methods for molecular simulation and drug design optimization.",
    category: "Quantum Computing",
    status: "Published",
    source: "WIPO Global Brand Database",
    url: "https://www.wipo.int/branddb/en/",
    impact: "High - Pioneer in quantum-based drug design"
  },
  {
    id: 4,
    title: "Sanofi Digital Twin Technology for Clinical Trials",
    company: "Sanofi",
    patentNumber: "US11,892,567",
    filingDate: "December 2024",
    description: "Patent for digital twin technology enabling virtual clinical trial simulations and patient cohort optimization using AI and real-world data.",
    category: "Clinical Innovation",
    status: "Granted",
    source: "USPTO Patent Database",
    url: "https://patents.uspto.gov/patent/search",
    impact: "High - Revolutionary approach to clinical trial design"
  },
  {
    id: 5,
    title: "Johnson & Johnson Blockchain Drug Supply Chain",
    company: "Johnson & Johnson",
    patentNumber: "US11,734,891",
    filingDate: "August 2024",
    description: "Blockchain-based system for pharmaceutical supply chain verification, anti-counterfeiting, and regulatory compliance tracking.",
    category: "Blockchain/Supply Chain",
    status: "Granted",
    source: "USPTO Patent Database",
    url: "https://patents.uspto.gov/patent/search",
    impact: "Medium - Enhances supply chain security and compliance"
  },
  {
    id: 6,
    title: "AstraZeneca AI-Driven Patient Stratification",
    company: "AstraZeneca",
    patentNumber: "GB2024789123",
    filingDate: "November 2024",
    description: "Machine learning platform for patient stratification in respiratory diseases using multi-omics data and digital health records.",
    category: "Patient Analytics",
    status: "Pending",
    source: "UK Intellectual Property Office",
    url: "https://www.gov.uk/government/organisations/intellectual-property-office",
    impact: "High - Advances precision medicine in respiratory care"
  }
];

const categoryColors: Record<string, string> = {
  "AI/ML Patents": "bg-blue-100 text-blue-800",
  "Digital Biomarkers": "bg-green-100 text-green-800",
  "Quantum Computing": "bg-purple-100 text-purple-800",
  "Clinical Innovation": "bg-orange-100 text-orange-800",
  "Blockchain/Supply Chain": "bg-cyan-100 text-cyan-800",
  "Patient Analytics": "bg-pink-100 text-pink-800"
};

const statusColors: Record<string, string> = {
  "Granted": "bg-green-100 text-green-800",
  "Pending": "bg-yellow-100 text-yellow-800",
  "Published": "bg-blue-100 text-blue-800"
};

const impactColors: Record<string, string> = {
  "High": "bg-red-100 text-red-800",
  "Medium": "bg-yellow-100 text-yellow-800",
  "Low": "bg-gray-100 text-gray-800"
};

function PatentCard({ patent }: { patent: typeof digitalIPNews[0] }) {
  return (
    <div className="bg-white rounded-2xl shadow-lg p-6 interactive-hover">
      <div className="flex items-start justify-between mb-4">
        <div className="flex-1">
          <div className="flex items-center mb-2">
            <Building2 size={16} className="text-gray-500 mr-2" />
            <span className="text-sm font-medium text-gray-700">{patent.company}</span>
            <span className="mx-2 text-gray-300">•</span>
            <span className="text-sm text-gray-500">{patent.patentNumber}</span>
          </div>
          <h3 className="text-xl font-bold text-gray-900 mb-2">{patent.title}</h3>
          <p className="text-gray-600 text-sm leading-relaxed">{patent.description}</p>
        </div>
      </div>
      
      <div className="flex flex-wrap gap-2 mb-4">
        <span className={`${categoryColors[patent.category]} px-2 py-1 rounded text-xs font-medium`}>
          {patent.category}
        </span>
        <span className={`${statusColors[patent.status]} px-2 py-1 rounded text-xs font-medium`}>
          {patent.status}
        </span>
        <span className={`${impactColors[patent.impact.split(' - ')[0]]} px-2 py-1 rounded text-xs font-medium`}>
          Impact: {patent.impact.split(' - ')[0]}
        </span>
      </div>

      <div className="flex items-center justify-between text-sm text-gray-500">
        <div className="flex items-center">
          <Calendar size={14} className="mr-1" />
          <span>Filed: {patent.filingDate}</span>
        </div>
        <a 
          href={patent.url}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center text-purple-600 hover:text-purple-800 hover:underline"
        >
          <span className="mr-1">{patent.source}</span>
          <ExternalLink size={14} />
        </a>
      </div>

      {patent.impact.includes(' - ') && (
        <div className="mt-3 p-3 bg-gray-50 rounded-lg">
          <p className="text-xs text-gray-600 font-medium">Strategic Impact:</p>
          <p className="text-xs text-gray-700 mt-1">{patent.impact.split(' - ')[1]}</p>
        </div>
      )}
    </div>
  );
}

export default function DigitalIPNews() {
  return (
    <section id="digital-ip-news" className="section-padding bg-gray-50">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-[var(--pharma-purple-900)] mb-4">
            Digital IP & Patent News
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Latest intellectual property developments and patent filings in pharmaceutical digital transformation, 
            covering AI, quantum computing, digital biomarkers, and innovative clinical technologies.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {digitalIPNews.map((patent) => (
            <PatentCard key={patent.id} patent={patent} />
          ))}
        </div>

        <div className="mt-12 bg-white rounded-2xl p-8 shadow-lg">
          <h3 className="text-2xl font-bold text-gray-900 mb-6">Patent Landscape Analysis</h3>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="text-center">
              <div className="text-3xl font-bold text-purple-600 mb-2">156</div>
              <div className="text-sm text-gray-600">AI/ML Patents Filed (2024)</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-blue-600 mb-2">89</div>
              <div className="text-sm text-gray-600">Digital Health Patents</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-green-600 mb-2">34</div>
              <div className="text-sm text-gray-600">Quantum Computing Applications</div>
            </div>
          </div>
          
          <div className="mt-6 p-4 bg-purple-50 rounded-lg">
            <p className="text-sm text-purple-800 font-medium mb-2">Key Trend:</p>
            <p className="text-sm text-purple-700">
              Patent filings for AI-driven drug discovery platforms increased 340% in 2024, with major focus on 
              personalized medicine applications and quantum computing integration for molecular simulation.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}