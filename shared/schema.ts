import { pgTable, text, serial, integer, jsonb, timestamp } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const companies = pgTable("companies", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  category: text("category").notNull(), // "disruptors", "integrators", "followers"
  logo: text("logo"),
  digitalMaturityScore: integer("digital_maturity_score").notNull().default(0),
  commitmentLevels: jsonb("commitment_levels").$type<{
    drugDiscovery: string;
    clinicalTrialDesign: string;
    clinicalTrialOperations: string;
    patientSegmentation: string;
  }>(),
  createdAt: timestamp("created_at").defaultNow(),
});

export const techGiants = pgTable("tech_giants", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  logo: text("logo"),
  description: text("description").notNull(),
  innovations: jsonb("innovations").$type<string[]>().default([]),
  createdAt: timestamp("created_at").defaultNow(),
});

export const partnerships = pgTable("partnerships", {
  id: serial("id").primaryKey(),
  pharmaCompany: text("pharma_company").notNull(),
  partner: text("partner").notNull(),
  partnershipType: text("partnership_type").notNull(),
  dealValue: text("deal_value"),
  description: text("description").notNull(),
  strategicRationale: text("strategic_rationale").notNull(),
  technologies: jsonb("technologies").$type<string[]>().default([]),
  createdAt: timestamp("created_at").defaultNow(),
});

export const recommendations = pgTable("recommendations", {
  id: serial("id").primaryKey(),
  title: text("title").notNull(),
  description: text("description").notNull(),
  businessImpact: text("business_impact").notNull(),
  priority: text("priority").notNull(), // "high", "medium", "low"
  icon: text("icon").default("rocket"),
  createdAt: timestamp("created_at").defaultNow(),
});

export const outlookPredictions = pgTable("outlook_predictions", {
  id: serial("id").primaryKey(),
  timeframe: text("timeframe").notNull(), // "Q1-Q2 2025", "Q3-Q4 2025", "2026+"
  predictions: jsonb("predictions").$type<string[]>().default([]),
  createdAt: timestamp("created_at").defaultNow(),
});

export const emergingTrends = pgTable("emerging_trends", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  description: text("description").notNull(),
  icon: text("icon").notNull(),
  createdAt: timestamp("created_at").defaultNow(),
});

// Insert schemas
export const insertCompanySchema = createInsertSchema(companies).omit({
  id: true,
  createdAt: true,
});

export const insertTechGiantSchema = createInsertSchema(techGiants).omit({
  id: true,
  createdAt: true,
});

export const insertPartnershipSchema = createInsertSchema(partnerships).omit({
  id: true,
  createdAt: true,
});

export const insertRecommendationSchema = createInsertSchema(recommendations).omit({
  id: true,
  createdAt: true,
});

export const insertOutlookPredictionSchema = createInsertSchema(outlookPredictions).omit({
  id: true,
  createdAt: true,
});

export const insertEmergingTrendSchema = createInsertSchema(emergingTrends).omit({
  id: true,
  createdAt: true,
});

// Types
export type Company = typeof companies.$inferSelect;
export type InsertCompany = z.infer<typeof insertCompanySchema>;

export type TechGiant = typeof techGiants.$inferSelect;
export type InsertTechGiant = z.infer<typeof insertTechGiantSchema>;

export type Partnership = typeof partnerships.$inferSelect;
export type InsertPartnership = z.infer<typeof insertPartnershipSchema>;

export type Recommendation = typeof recommendations.$inferSelect;
export type InsertRecommendation = z.infer<typeof insertRecommendationSchema>;

export type OutlookPrediction = typeof outlookPredictions.$inferSelect;
export type InsertOutlookPrediction = z.infer<typeof insertOutlookPredictionSchema>;

export type EmergingTrend = typeof emergingTrends.$inferSelect;
export type InsertEmergingTrend = z.infer<typeof insertEmergingTrendSchema>;
