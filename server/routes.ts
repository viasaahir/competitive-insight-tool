import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertCompanySchema, insertTechGiantSchema, insertPartnershipSchema } from "@shared/schema";
import multer from "multer";

const upload = multer({ storage: multer.memoryStorage() });

export async function registerRoutes(app: Express): Promise<Server> {
  // Companies endpoints
  app.get("/api/companies", async (req, res) => {
    try {
      const { category } = req.query;
      let companies;
      
      if (category && typeof category === 'string') {
        companies = await storage.getCompaniesByCategory(category);
      } else {
        companies = await storage.getCompanies();
      }
      
      res.json(companies);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch companies" });
    }
  });

  app.post("/api/companies", async (req, res) => {
    try {
      const validatedData = insertCompanySchema.parse(req.body);
      const company = await storage.createCompany(validatedData);
      res.status(201).json(company);
    } catch (error) {
      res.status(400).json({ message: "Invalid company data" });
    }
  });

  app.put("/api/companies/:id", async (req, res) => {
    try {
      const id = parseInt(req.params.id);
      const validatedData = insertCompanySchema.partial().parse(req.body);
      const company = await storage.updateCompany(id, validatedData);
      
      if (!company) {
        return res.status(404).json({ message: "Company not found" });
      }
      
      res.json(company);
    } catch (error) {
      res.status(400).json({ message: "Invalid company data" });
    }
  });

  // Tech Giants endpoints
  app.get("/api/tech-giants", async (req, res) => {
    try {
      const techGiants = await storage.getTechGiants();
      res.json(techGiants);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch tech giants" });
    }
  });

  app.post("/api/tech-giants", async (req, res) => {
    try {
      const validatedData = insertTechGiantSchema.parse(req.body);
      const techGiant = await storage.createTechGiant(validatedData);
      res.status(201).json(techGiant);
    } catch (error) {
      res.status(400).json({ message: "Invalid tech giant data" });
    }
  });

  // Partnerships endpoints
  app.get("/api/partnerships", async (req, res) => {
    try {
      const partnerships = await storage.getPartnerships();
      res.json(partnerships);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch partnerships" });
    }
  });

  app.post("/api/partnerships", async (req, res) => {
    try {
      const validatedData = insertPartnershipSchema.parse(req.body);
      const partnership = await storage.createPartnership(validatedData);
      res.status(201).json(partnership);
    } catch (error) {
      res.status(400).json({ message: "Invalid partnership data" });
    }
  });

  // Recommendations endpoints
  app.get("/api/recommendations", async (req, res) => {
    try {
      const recommendations = await storage.getRecommendations();
      res.json(recommendations);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch recommendations" });
    }
  });

  // Outlook predictions endpoints
  app.get("/api/outlook-predictions", async (req, res) => {
    try {
      const predictions = await storage.getOutlookPredictions();
      res.json(predictions);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch outlook predictions" });
    }
  });

  // Emerging trends endpoints
  app.get("/api/emerging-trends", async (req, res) => {
    try {
      const trends = await storage.getEmergingTrends();
      res.json(trends);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch emerging trends" });
    }
  });

  // Data import endpoint
  app.post("/api/import-data", upload.single('file'), async (req, res) => {
    try {
      if (!req.file) {
        return res.status(400).json({ message: "No file uploaded" });
      }

      const fileContent = req.file.buffer.toString('utf-8');
      let data;

      if (req.file.mimetype === 'application/json') {
        data = JSON.parse(fileContent);
      } else if (req.file.mimetype === 'text/csv') {
        // Simple CSV parsing - in production, use a proper CSV parser
        const lines = fileContent.split('\n');
        const headers = lines[0].split(',');
        data = {
          companies: lines.slice(1).filter(line => line.trim()).map(line => {
            const values = line.split(',');
            const company: any = {};
            headers.forEach((header, index) => {
              company[header.trim()] = values[index]?.trim();
            });
            return company;
          })
        };
      } else {
        return res.status(400).json({ message: "Unsupported file format. Please use JSON or CSV." });
      }

      await storage.importData(data);
      res.json({ message: "Data imported successfully" });
    } catch (error) {
      console.error("Import error:", error);
      res.status(400).json({ message: "Failed to import data. Please check file format." });
    }
  });

  // Export data endpoint
  app.get("/api/export-data", async (req, res) => {
    try {
      const companies = await storage.getCompanies();
      const techGiants = await storage.getTechGiants();
      const partnerships = await storage.getPartnerships();
      const recommendations = await storage.getRecommendations();
      const outlookPredictions = await storage.getOutlookPredictions();
      const emergingTrends = await storage.getEmergingTrends();

      const exportData = {
        companies,
        techGiants,
        partnerships,
        recommendations,
        outlookPredictions,
        emergingTrends,
        exportedAt: new Date().toISOString()
      };

      res.setHeader('Content-Type', 'application/json');
      res.setHeader('Content-Disposition', 'attachment; filename=pharma-intelligence-data.json');
      res.json(exportData);
    } catch (error) {
      res.status(500).json({ message: "Failed to export data" });
    }
  });

  // AI Insights endpoint
  app.post("/api/ai-insights", async (req, res) => {
    try {
      const { query } = req.body;
      
      if (!query || typeof query !== 'string') {
        return res.status(400).json({ message: "Query is required" });
      }

      // Get all data to provide context
      const companies = await storage.getCompanies();
      const techGiants = await storage.getTechGiants();
      const partnerships = await storage.getPartnerships();
      const recommendations = await storage.getRecommendations();
      
      // Create structured response based on query keywords
      let answer = "";
      const lowerQuery = query.toLowerCase();
      
      if (lowerQuery.includes('leader') || lowerQuery.includes('top') || lowerQuery.includes('best')) {
        const leaders = companies.filter(c => c.digitalMaturityScore >= 85).sort((a, b) => b.digitalMaturityScore - a.digitalMaturityScore);
        answer = `Based on our analysis, the digital transformation leaders are: ${leaders.map(c => `${c.name} (${c.digitalMaturityScore}/100)`).join(', ')}. These companies demonstrate comprehensive AI strategies with significant investments in digital initiatives.`;
      } else if (lowerQuery.includes('partnership') || lowerQuery.includes('collaboration')) {
        answer = `Our data shows ${partnerships.length} major partnerships across the pharmaceutical industry. Key strategic partnerships include ${partnerships.slice(0, 3).map(p => `${p.pharmaCompany} with ${p.partner}`).join(', ')}. These collaborations focus on AI/ML capabilities, drug discovery platforms, and digital health solutions.`;
      } else if (lowerQuery.includes('investment') || lowerQuery.includes('spending')) {
        const highInvestors = companies.filter(c => c.digitalMaturityScore >= 80);
        answer = `Investment leaders in digital transformation include ${highInvestors.map(c => c.name).join(', ')}, with total industry investment exceeding $5B+ focused on AI partnerships, talent acquisition, and patent development.`;
      } else if (lowerQuery.includes('score') || lowerQuery.includes('ranking')) {
        const avgScore = Math.round(companies.reduce((sum, c) => sum + c.digitalMaturityScore, 0) / companies.length);
        answer = `Digital maturity scores range from ${Math.min(...companies.map(c => c.digitalMaturityScore))} to ${Math.max(...companies.map(c => c.digitalMaturityScore))}, with an industry average of ${avgScore}/100. ${companies.filter(c => c.digitalMaturityScore >= 85).length} companies are classified as leaders (85-100), while ${companies.filter(c => c.digitalMaturityScore < 70).length} companies are still developing their digital capabilities.`;
      } else if (lowerQuery.includes('sanofi')) {
        const sanofi = companies.find(c => c.name === 'Sanofi');
        if (sanofi) {
          answer = `Sanofi ranks among the top performers with a digital maturity score of ${sanofi.digitalMaturityScore}/100. The company has publicly announced its ambition to be "the first pharma company powered by artificial intelligence at scale" and demonstrates strong commitment across AI partnerships, talent acquisition, and digital innovation initiatives.`;
        } else {
          answer = `Sanofi is positioning itself as a digital transformation leader in the pharmaceutical industry with significant investments in AI and digital health initiatives.`;
        }
      } else if (lowerQuery.includes('roche')) {
        const roche = companies.find(c => c.name === 'Roche');
        if (roche) {
          answer = `Roche leads the industry with a digital maturity score of ${roche.digitalMaturityScore}/100. The company excels in strategic AI partnerships, including collaborations with Caris Life Sciences for AI-based platform development and novel cancer target identification.`;
        }
      } else if (lowerQuery.includes('executive summary') || lowerQuery.includes('overview') || lowerQuery.includes('industry summary')) {
        answer = `The U.S. pharmaceutical industry is accelerating its digital transformation, with AI now at the core of R&D, clinical trials, manufacturing, and patient engagement strategies.

1. Digital Maturity Rankings: Roche leads in overall AI readiness (${companies.find(c => c.name === 'Roche')?.digitalMaturityScore || 77}/100), closely followed by Johnson & Johnson, Novartis, and Sanofi. Each is scored on investment, talent, partnerships, and patents.

2. Surging AI Investments: Pharma has seen an explosion of AI-focused deals – from Roche's $1.9B purchase of Flatiron Health for real-world cancer data to Sanofi's partnerships worth up to $5.2B with Exscientia and $1.2B with Insilico Medicine.

3. Tech Giants' Impact: Google's health data prowess, Microsoft's AI cloud tools, and Amazon's foray into pharmacy are injecting new competition. Pharma companies are teaming up with Big Tech on AI projects (e.g. Novartis with Microsoft).

4. Focus Areas: Major investment is concentrated in AI-driven drug discovery, clinical trial optimization, smart manufacturing, and patient engagement. Patent trends show pharma companies aggressively filing AI-related patents, though only 3 of the top 50 pharmas have made AI startup acquisitions.

5. Key Stat: 95% of pharmaceutical companies report investing in AI capabilities, and AI applications could generate up to $350–$410 billion in annual value for the industry by 2025.`;
      } else {
        const avgScore = Math.round(companies.reduce((sum, c) => sum + c.digitalMaturityScore, 0) / companies.length);
        answer = `Based on our competitive intelligence analysis of ${companies.length} large-cap pharmaceutical companies, the industry shows strong digital transformation momentum with an average score of ${avgScore}/100. Key trends include strategic AI partnerships, significant R&D investments, and accelerated patent filing in digital health technologies.`;
      }
      
      res.json({ 
        response: answer,
        source: "Analysis based on 2024 pharmaceutical competitive intelligence data"
      });
    } catch (error) {
      console.error('AI Insights error:', error);
      res.status(500).json({ message: "Failed to generate insights" });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
