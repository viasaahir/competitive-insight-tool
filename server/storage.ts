import {
  companies,
  techGiants,
  partnerships,
  recommendations,
  outlookPredictions,
  emergingTrends,
  type Company,
  type InsertCompany,
  type TechGiant,
  type InsertTechGiant,
  type Partnership,
  type InsertPartnership,
  type Recommendation,
  type InsertRecommendation,
  type OutlookPrediction,
  type InsertOutlookPrediction,
  type EmergingTrend,
  type InsertEmergingTrend,
} from "@shared/schema";

export interface IStorage {
  // Companies
  getCompanies(): Promise<Company[]>;
  getCompaniesByCategory(category: string): Promise<Company[]>;
  createCompany(company: InsertCompany): Promise<Company>;
  updateCompany(id: number, company: Partial<InsertCompany>): Promise<Company | undefined>;
  deleteCompany(id: number): Promise<boolean>;

  // Tech Giants
  getTechGiants(): Promise<TechGiant[]>;
  createTechGiant(techGiant: InsertTechGiant): Promise<TechGiant>;

  // Partnerships
  getPartnerships(): Promise<Partnership[]>;
  createPartnership(partnership: InsertPartnership): Promise<Partnership>;

  // Recommendations
  getRecommendations(): Promise<Recommendation[]>;
  createRecommendation(recommendation: InsertRecommendation): Promise<Recommendation>;

  // Outlook Predictions
  getOutlookPredictions(): Promise<OutlookPrediction[]>;
  createOutlookPrediction(prediction: InsertOutlookPrediction): Promise<OutlookPrediction>;

  // Emerging Trends
  getEmergingTrends(): Promise<EmergingTrend[]>;
  createEmergingTrend(trend: InsertEmergingTrend): Promise<EmergingTrend>;

  // Data Import
  importData(data: {
    companies?: InsertCompany[];
    techGiants?: InsertTechGiant[];
    partnerships?: InsertPartnership[];
    recommendations?: InsertRecommendation[];
    outlookPredictions?: InsertOutlookPrediction[];
    emergingTrends?: InsertEmergingTrend[];
  }): Promise<void>;
}

export class MemStorage implements IStorage {
  private companies: Map<number, Company> = new Map();
  private techGiants: Map<number, TechGiant> = new Map();
  private partnerships: Map<number, Partnership> = new Map();
  private recommendations: Map<number, Recommendation> = new Map();
  private outlookPredictions: Map<number, OutlookPrediction> = new Map();
  private emergingTrends: Map<number, EmergingTrend> = new Map();
  private currentId = 1;

  constructor() {
    this.initializeDefaultData();
  }

  private initializeDefaultData() {
    // Initialize with sample data matching the design
    const defaultCompanies: InsertCompany[] = [
      {
        name: "Roche",
        category: "disruptors",
        digitalMaturityScore: 77,
        commitmentLevels: {
          drugDiscovery: "extensive",
          clinicalTrialDesign: "significant",
          clinicalTrialOperations: "significant",
          patientSegmentation: "significant"
        }
      },
      {
        name: "Novartis",
        category: "disruptors",
        digitalMaturityScore: 61,
        commitmentLevels: {
          drugDiscovery: "significant",
          clinicalTrialDesign: "limited",
          clinicalTrialOperations: "limited",
          patientSegmentation: "limited"
        }
      },
      {
        name: "Bayer",
        category: "disruptors",
        digitalMaturityScore: 70,
        commitmentLevels: {
          drugDiscovery: "significant",
          clinicalTrialDesign: "significant",
          clinicalTrialOperations: "significant",
          patientSegmentation: "significant"
        }
      },
      {
        name: "Johnson & Johnson",
        category: "disruptors",
        digitalMaturityScore: 67,
        commitmentLevels: {
          drugDiscovery: "significant",
          clinicalTrialDesign: "significant",
          clinicalTrialOperations: "significant",
          patientSegmentation: "limited"
        }
      },
      {
        name: "Sanofi",
        category: "integrators",
        digitalMaturityScore: 59,
        commitmentLevels: {
          drugDiscovery: "limited",
          clinicalTrialDesign: "significant",
          clinicalTrialOperations: "limited",
          patientSegmentation: "limited"
        }
      },
      {
        name: "Pfizer",
        category: "integrators",
        digitalMaturityScore: 52,
        commitmentLevels: {
          drugDiscovery: "limited",
          clinicalTrialDesign: "limited",
          clinicalTrialOperations: "minimal",
          patientSegmentation: "limited"
        }
      }
    ];

    const defaultTechGiants: InsertTechGiant[] = [
      {
        name: "Google",
        description: "Advanced AI models for drug discovery and clinical trial optimization through DeepMind's protein folding predictions and quantum computing initiatives.",
        innovations: ["AlphaFold 3 protein structure prediction", "Quantum AI for molecular simulation"]
      },
      {
        name: "Microsoft",
        description: "Azure AI services and Microsoft 365 integration for pharmaceutical research collaboration, with specialized healthcare cloud solutions.",
        innovations: ["Azure Healthcare APIs", "OpenAI integration for research"]
      },
      {
        name: "OpenAI",
        description: "GPT models for clinical documentation, drug discovery literature analysis, and patient communication automation in pharmaceutical workflows.",
        innovations: ["GPT-4 for clinical analysis", "API integrations for pharma"]
      }
    ];

    const defaultPartnerships: InsertPartnership[] = [
      {
        pharmaCompany: "Roche",
        partner: "Caris Life Sciences",
        partnershipType: "Strategic Partnership",
        description: "Genentech partnered with Caris Life Sciences to utilize Caris' AI-based platform for identifying novel cancer targets and developing antibody-drug conjugates (ADCs).",
        strategicRationale: "Leveraging large datasets and AI to identify nuanced patient cohorts for precision therapies, enhancing personalized medicine capabilities.",
        technologies: ["AI Platform", "Cancer Research", "Precision Medicine"]
      },
      {
        pharmaCompany: "Sanofi",
        partner: "OpenAI & Formation Bio",
        partnershipType: "AI Collaboration",
        dealValue: "$100M+",
        description: "Introduced 'Muse' in collaboration with OpenAI and Formation Bio, an AI-powered tool designed to expedite and optimize patient recruitment strategies for clinical trials.",
        strategicRationale: "Leveraging advanced trial simulations and predictive analytics to optimize endpoint selection and feasibility. 'Muse' will be live in Q1 2025.",
        technologies: ["OpenAI GPT", "Clinical Trials", "Patient Recruitment", "Q1 2025 Launch"]
      }
    ];

    defaultCompanies.forEach(company => this.createCompany(company));
    defaultTechGiants.forEach(techGiant => this.createTechGiant(techGiant));
    defaultPartnerships.forEach(partnership => this.createPartnership(partnership));
  }

  async getCompanies(): Promise<Company[]> {
    return Array.from(this.companies.values());
  }

  async getCompaniesByCategory(category: string): Promise<Company[]> {
    return Array.from(this.companies.values()).filter(c => c.category === category);
  }

  async createCompany(insertCompany: InsertCompany): Promise<Company> {
    const id = this.currentId++;
    const company: Company = {
      ...insertCompany,
      id,
      createdAt: new Date(),
      logo: insertCompany.logo || null,
    };
    this.companies.set(id, company);
    return company;
  }

  async updateCompany(id: number, updates: Partial<InsertCompany>): Promise<Company | undefined> {
    const company = this.companies.get(id);
    if (!company) return undefined;
    
    const updatedCompany = { ...company, ...updates };
    this.companies.set(id, updatedCompany);
    return updatedCompany;
  }

  async deleteCompany(id: number): Promise<boolean> {
    return this.companies.delete(id);
  }

  async getTechGiants(): Promise<TechGiant[]> {
    return Array.from(this.techGiants.values());
  }

  async createTechGiant(insertTechGiant: InsertTechGiant): Promise<TechGiant> {
    const id = this.currentId++;
    const techGiant: TechGiant = {
      ...insertTechGiant,
      id,
      createdAt: new Date(),
    };
    this.techGiants.set(id, techGiant);
    return techGiant;
  }

  async getPartnerships(): Promise<Partnership[]> {
    return Array.from(this.partnerships.values());
  }

  async createPartnership(insertPartnership: InsertPartnership): Promise<Partnership> {
    const id = this.currentId++;
    const partnership: Partnership = {
      ...insertPartnership,
      id,
      createdAt: new Date(),
    };
    this.partnerships.set(id, partnership);
    return partnership;
  }

  async getRecommendations(): Promise<Recommendation[]> {
    return Array.from(this.recommendations.values());
  }

  async createRecommendation(insertRecommendation: InsertRecommendation): Promise<Recommendation> {
    const id = this.currentId++;
    const recommendation: Recommendation = {
      ...insertRecommendation,
      id,
      createdAt: new Date(),
    };
    this.recommendations.set(id, recommendation);
    return recommendation;
  }

  async getOutlookPredictions(): Promise<OutlookPrediction[]> {
    return Array.from(this.outlookPredictions.values());
  }

  async createOutlookPrediction(insertPrediction: InsertOutlookPrediction): Promise<OutlookPrediction> {
    const id = this.currentId++;
    const prediction: OutlookPrediction = {
      ...insertPrediction,
      id,
      createdAt: new Date(),
    };
    this.outlookPredictions.set(id, prediction);
    return prediction;
  }

  async getEmergingTrends(): Promise<EmergingTrend[]> {
    return Array.from(this.emergingTrends.values());
  }

  async createEmergingTrend(insertTrend: InsertEmergingTrend): Promise<EmergingTrend> {
    const id = this.currentId++;
    const trend: EmergingTrend = {
      ...insertTrend,
      id,
      createdAt: new Date(),
    };
    this.emergingTrends.set(id, trend);
    return trend;
  }

  async importData(data: {
    companies?: InsertCompany[];
    techGiants?: InsertTechGiant[];
    partnerships?: InsertPartnership[];
    recommendations?: InsertRecommendation[];
    outlookPredictions?: InsertOutlookPrediction[];
    emergingTrends?: InsertEmergingTrend[];
  }): Promise<void> {
    if (data.companies) {
      for (const company of data.companies) {
        await this.createCompany(company);
      }
    }
    if (data.techGiants) {
      for (const techGiant of data.techGiants) {
        await this.createTechGiant(techGiant);
      }
    }
    if (data.partnerships) {
      for (const partnership of data.partnerships) {
        await this.createPartnership(partnership);
      }
    }
    if (data.recommendations) {
      for (const recommendation of data.recommendations) {
        await this.createRecommendation(recommendation);
      }
    }
    if (data.outlookPredictions) {
      for (const prediction of data.outlookPredictions) {
        await this.createOutlookPrediction(prediction);
      }
    }
    if (data.emergingTrends) {
      for (const trend of data.emergingTrends) {
        await this.createEmergingTrend(trend);
      }
    }
  }
}

export const storage = new MemStorage();
