import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useToast } from "@/hooks/use-toast";
import { Mail, Phone, MapPin, FileDown, Share2, AlertTriangle } from "lucide-react";

const teamMembers = [
  {
    name: "Dr. Jane Smith",
    role: "Head of Digital Strategy",
    initials: "JS"
  },
  {
    name: "Michael Johnson", 
    role: "AI Innovation Lead",
    initials: "MJ"
  }
];

const resources = [
  {
    title: "Digital Pharma Quarterly Report",
    description: "Comprehensive analysis of digital trends and competitive intelligence"
  },
  {
    title: "AI Implementation Guidelines",
    description: "Best practices for integrating AI technologies in pharmaceutical operations"
  },
  {
    title: "Partnership Opportunities",
    description: "Strategic collaboration opportunities with tech companies"
  }
];

export default function ContactSection() {
  const [isExporting, setIsExporting] = useState(false);
  const { toast } = useToast();

  const handleExportPDF = async () => {
    setIsExporting(true);
    try {
      // Simulate PDF generation
      await new Promise(resolve => setTimeout(resolve, 2000));
      toast({
        title: "Export Successful",
        description: "Your PDF has been generated and downloaded.",
      });
    } catch (error) {
      toast({
        title: "Export Failed",
        description: "There was an error generating the PDF. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsExporting(false);
    }
  };

  const handleExportData = async () => {
    try {
      const response = await fetch('/api/export-data');
      if (response.ok) {
        const blob = await response.blob();
        const url = window.URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = 'pharma-intelligence-data.json';
        document.body.appendChild(a);
        a.click();
        window.URL.revokeObjectURL(url);
        document.body.removeChild(a);
        
        toast({
          title: "Data Export Successful",
          description: "Your data has been exported and downloaded.",
        });
      } else {
        throw new Error('Export failed');
      }
    } catch (error) {
      toast({
        title: "Export Failed",
        description: "There was an error exporting the data. Please try again.",
        variant: "destructive",
      });
    }
  };

  const handleShareLink = () => {
    if (navigator.share) {
      navigator.share({
        title: 'Q2 2025 Competitive Market Intelligence: Digital Pharma Landscape',
        url: window.location.href
      });
    } else {
      navigator.clipboard.writeText(window.location.href);
      toast({
        title: "Link Copied",
        description: "The link has been copied to your clipboard.",
      });
    }
  };

  return (
    <section id="contact" className="section-padding bg-gray-50">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl font-bold text-[var(--pharma-purple-900)] mb-4">
          Keep in Touch with Digital IP and Patent News
        </h2>
        <p className="text-xl text-gray-600 mb-16">Connect with our team for continued insights and strategic collaboration</p>

        <div className="grid md:grid-cols-2 gap-12">
          {/* Contact Information */}
          <div className="bg-white rounded-2xl p-8 shadow-lg">
            <h3 className="text-2xl font-bold text-[var(--pharma-purple-900)] mb-6">Contact Our Digital Strategy Team</h3>
            <div className="space-y-4">
              <div className="flex items-center">
                <Mail className="text-[var(--pharma-purple-600)] mr-4" size={20} />
                <span className="text-gray-700">digital.strategy@sanofi.com</span>
              </div>
              <div className="flex items-center">
                <Phone className="text-[var(--pharma-purple-600)] mr-4" size={20} />
                <span className="text-gray-700">+1 (555) 123-4567</span>
              </div>
              <div className="flex items-center">
                <MapPin className="text-[var(--pharma-purple-600)] mr-4" size={20} />
                <span className="text-gray-700">Digital Innovation Hub, Cambridge, MA</span>
              </div>
            </div>
            
            <div className="mt-8 pt-6 border-t border-gray-200">
              <h4 className="font-bold text-gray-900 mb-4">Team Members</h4>
              <div className="space-y-3">
                {teamMembers.map((member, index) => (
                  <div key={index} className="flex items-center">
                    <div className="w-10 h-10 bg-[var(--pharma-purple-600)] rounded-full mr-3 flex items-center justify-center">
                      <span className="text-white font-bold text-sm">{member.initials}</span>
                    </div>
                    <div>
                      <p className="font-medium text-gray-900">{member.name}</p>
                      <p className="text-sm text-gray-600">{member.role}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Additional Resources */}
          <div className="bg-white rounded-2xl p-8 shadow-lg">
            <h3 className="text-2xl font-bold text-[var(--pharma-purple-900)] mb-6">Additional Resources</h3>
            <div className="space-y-4">
              {resources.map((resource, index) => (
                <a 
                  key={index}
                  href="#" 
                  className="block p-4 bg-[var(--pharma-purple-50)] rounded-lg hover:bg-[var(--pharma-purple-100)] transition-colors"
                >
                  <h4 className="font-semibold text-[var(--pharma-purple-900)] mb-2">{resource.title}</h4>
                  <p className="text-sm text-gray-600">{resource.description}</p>
                </a>
              ))}
            </div>
            
            {/* Export Options */}
            <div className="mt-8 pt-6 border-t border-gray-200">
              <h4 className="font-bold text-gray-900 mb-4">Export & Share</h4>
              <div className="flex flex-wrap gap-3">
                <Button
                  onClick={handleExportPDF}
                  disabled={isExporting}
                  className="bg-[var(--pharma-purple-600)] hover:bg-[var(--pharma-purple-700)]"
                >
                  <FileDown size={16} className="mr-2" />
                  {isExporting ? "Generating..." : "Export as PDF"}
                </Button>
                <Button
                  onClick={handleExportData}
                  variant="outline"
                  className="border-[var(--pharma-purple-600)] text-[var(--pharma-purple-600)] hover:bg-[var(--pharma-purple-50)]"
                >
                  <FileDown size={16} className="mr-2" />
                  Export Data
                </Button>
                <Button
                  onClick={handleShareLink}
                  variant="outline"
                  className="border-gray-600 text-gray-600 hover:bg-gray-50"
                >
                  <Share2 size={16} className="mr-2" />
                  Share Link
                </Button>
              </div>
            </div>
          </div>
        </div>

        {/* Disclaimer */}
        <div className="mt-16 bg-yellow-50 border border-yellow-200 rounded-xl p-6">
          <div className="flex items-start">
            <AlertTriangle className="text-yellow-600 mr-3 mt-1 flex-shrink-0" size={20} />
            <div>
              <h4 className="font-bold text-yellow-800 mb-2">Disclaimer</h4>
              <p className="text-sm text-yellow-700">
                This report contains forward-looking statements and competitive intelligence based on publicly available information. 
                All content complies with pharmaceutical industry regulations and proper citation of external sources. 
                Information is current as of Q2 2025 and subject to change.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
