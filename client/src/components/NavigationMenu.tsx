import { useState } from "react";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";

const navigationItems = [
  { href: "#hero", label: "Cover Page" },
  { href: "#executive-summary", label: "Executive Summary" },
  { href: "#digital-transformation", label: "Digital Classification" },
  { href: "#maturity-assessment", label: "Maturity Assessment" },
  { href: "#tech-giants", label: "Tech Giants" },
  { href: "#acquisitions", label: "Acquisitions" },
  { href: "#recommendations", label: "Recommendations" },
  { href: "#outlook", label: "Future Outlook" },
  { href: "#contact", label: "Contact" },
];

export default function NavigationMenu() {
  const [isOpen, setIsOpen] = useState(false);

  const handleNavClick = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
      setIsOpen(false);
    }
  };

  return (
    <div className="fixed bottom-6 right-6 z-50">
      <div className="bg-white rounded-full shadow-lg p-2">
        <Button
          onClick={() => setIsOpen(!isOpen)}
          className="w-12 h-12 bg-pharma-purple-700 hover:bg-pharma-purple-800 text-white rounded-full p-0"
        >
          {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </Button>
      </div>
      
      {isOpen && (
        <div className="absolute bottom-16 right-0 bg-white rounded-lg shadow-xl p-4 w-64">
          <nav className="space-y-2">
            {navigationItems.map((item) => (
              <button
                key={item.href}
                onClick={() => handleNavClick(item.href)}
                className="block w-full text-left px-3 py-2 text-sm text-gray-700 hover:bg-purple-50 rounded transition-colors"
              >
                {item.label}
              </button>
            ))}
          </nav>
        </div>
      )}
    </div>
  );
}
