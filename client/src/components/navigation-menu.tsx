import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Menu, X } from "lucide-react";

const navigationItems = [
  { id: "hero", label: "Cover Page" },
  { id: "executive-summary", label: "Executive Summary" },
  { id: "digital-transformation", label: "Digital Classification" },
  { id: "maturity-assessment", label: "Maturity Assessment" },
  { id: "tech-giants", label: "Tech Giants" },
  { id: "acquisitions", label: "Acquisitions" },
  { id: "recommendations", label: "Recommendations" },
  { id: "outlook", label: "Future Outlook" },
  { id: "digital-ip-news", label: "Digital IP & Patent News" },
];

export default function NavigationMenu() {
  const [isOpen, setIsOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("hero");

  useEffect(() => {
    const handleScroll = () => {
      const sections = navigationItems.map(item => document.getElementById(item.id));
      const scrollPosition = window.scrollY + 100;

      for (let i = sections.length - 1; i >= 0; i--) {
        const section = sections[i];
        if (section && section.offsetTop <= scrollPosition) {
          setActiveSection(navigationItems[i].id);
          break;
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
      setIsOpen(false);
    }
  };

  const handleClickOutside = (e: MouseEvent) => {
    const target = e.target as Element;
    if (!target.closest('.navigation-menu')) {
      setIsOpen(false);
    }
  };

  useEffect(() => {
    if (isOpen) {
      document.addEventListener("click", handleClickOutside);
      return () => document.removeEventListener("click", handleClickOutside);
    }
  }, [isOpen]);

  return (
    <div className="fixed bottom-6 right-6 z-50 navigation-menu">
      <div className="relative">
        {/* Navigation Items */}
        {isOpen && (
          <div className="absolute bottom-16 right-0 bg-white rounded-lg shadow-xl p-4 w-64 nav-transition">
            <nav className="space-y-2">
              {navigationItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => scrollToSection(item.id)}
                  className={`block w-full text-left px-3 py-2 text-sm rounded transition-colors ${
                    activeSection === item.id
                      ? "bg-[var(--pharma-purple-100)] text-[var(--pharma-purple-800)]"
                      : "text-gray-700 hover:bg-[var(--pharma-purple-50)]"
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </nav>
          </div>
        )}

        {/* Toggle Button */}
        <div className="bg-white rounded-full shadow-lg p-2">
          <Button
            onClick={() => setIsOpen(!isOpen)}
            className="w-12 h-12 rounded-full bg-[var(--pharma-purple-700)] hover:bg-[var(--pharma-purple-800)] text-white p-0"
          >
            {isOpen ? <X size={20} /> : <Menu size={20} />}
          </Button>
        </div>
      </div>
    </div>
  );
}
