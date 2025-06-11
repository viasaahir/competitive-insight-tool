// This file contains utility functions for data management and processing

export const categoryLabels = {
  disruptors: "Digital Disruptors",
  integrators: "Digital Integrators", 
  followers: "Digital Followers"
} as const;

export const commitmentLevels = {
  extensive: "Extensive & Strategic commitment",
  significant: "Significant commitment", 
  limited: "Limited commitment",
  minimal: "Minimal commitment"
} as const;

export const digitalCategories = {
  drugDiscovery: "Drug Discovery",
  clinicalTrialDesign: "Clinical Trial Design", 
  clinicalTrialOperations: "Clinical Trial Operations",
  patientSegmentation: "Patient Segmentation"
} as const;

// Utility function to get commitment level color
export const getCommitmentColor = (level: string): string => {
  switch (level?.toLowerCase()) {
    case "extensive":
      return "bg-[var(--pharma-purple-800)]";
    case "significant":
      return "bg-[var(--pharma-purple-600)]";
    case "limited":
      return "bg-[var(--pharma-purple-400)]";
    case "minimal":
      return "bg-[var(--pharma-purple-200)]";
    default:
      return "bg-gray-200";
  }
};

// Utility function to process CSV data
export const parseCSVData = (csvText: string) => {
  const lines = csvText.split('\n').filter(line => line.trim());
  if (lines.length < 2) return [];
  
  const headers = lines[0].split(',').map(h => h.trim());
  const data = [];
  
  for (let i = 1; i < lines.length; i++) {
    const values = lines[i].split(',').map(v => v.trim());
    const row: any = {};
    
    headers.forEach((header, index) => {
      row[header] = values[index] || '';
    });
    
    data.push(row);
  }
  
  return data;
};

// Utility function to validate company data
export const validateCompanyData = (data: any) => {
  const required = ['name', 'category', 'digitalMaturityScore'];
  return required.every(field => data[field] !== undefined && data[field] !== '');
};

// Utility function to format partnership data for display
export const formatPartnershipData = (partnerships: any[]) => {
  return partnerships.map(p => ({
    ...p,
    technologies: Array.isArray(p.technologies) ? p.technologies : []
  }));
};

// Export utility for generating downloadable data
export const prepareExportData = (data: any) => {
  return {
    ...data,
    exportedAt: new Date().toISOString(),
    version: "2.1",
    format: "JSON"
  };
};
