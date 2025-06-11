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

  const httpServer = createServer(app);
  return httpServer;
}
