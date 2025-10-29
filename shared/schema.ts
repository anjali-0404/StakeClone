import { sql } from "drizzle-orm";
import { pgTable, text, varchar, integer, decimal, timestamp, boolean } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

// Users table
export const users = pgTable("users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  username: text("username").notNull().unique(),
  email: text("email").notNull().unique(),
  password: text("password").notNull(),
  fullName: text("full_name").notNull(),
  kycStatus: text("kyc_status").notNull().default("pending"), // pending, verified, rejected
  totalInvested: decimal("total_invested", { precision: 12, scale: 2 }).notNull().default("0"),
  portfolioValue: decimal("portfolio_value", { precision: 12, scale: 2 }).notNull().default("0"),
  createdAt: timestamp("created_at").notNull().defaultNow(),
});

// Properties table
export const properties = pgTable("properties", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  name: text("name").notNull(),
  location: text("location").notNull(),
  description: text("description").notNull(),
  type: text("type").notNull(), // apartment, villa, penthouse
  totalValue: decimal("total_value", { precision: 12, scale: 2 }).notNull(),
  pricePerShare: decimal("price_per_share", { precision: 10, scale: 2 }).notNull(),
  minInvestment: decimal("min_investment", { precision: 10, scale: 2 }).notNull().default("500"),
  targetYield: decimal("target_yield", { precision: 5, scale: 2 }).notNull(), // percentage
  currentFunding: decimal("current_funding", { precision: 12, scale: 2 }).notNull().default("0"),
  totalShares: integer("total_shares").notNull(),
  availableShares: integer("available_shares").notNull(),
  imageUrl: text("image_url").notNull(),
  status: text("status").notNull().default("active"), // active, funded, closed
  featured: boolean("featured").notNull().default(false),
  createdAt: timestamp("created_at").notNull().defaultNow(),
});

// Investments table
export const investments = pgTable("investments", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").notNull().references(() => users.id),
  propertyId: varchar("property_id").notNull().references(() => properties.id),
  sharesOwned: integer("shares_owned").notNull(),
  totalInvested: decimal("total_invested", { precision: 12, scale: 2 }).notNull(),
  currentValue: decimal("current_value", { precision: 12, scale: 2 }).notNull(),
  purchaseDate: timestamp("purchase_date").notNull().defaultNow(),
});

// Transactions table
export const transactions = pgTable("transactions", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").notNull().references(() => users.id),
  propertyId: varchar("property_id").notNull().references(() => properties.id),
  type: text("type").notNull(), // investment, rental_income, sale, fee
  amount: decimal("amount", { precision: 12, scale: 2 }).notNull(),
  sharesTransacted: integer("shares_transacted"),
  description: text("description").notNull(),
  status: text("status").notNull().default("completed"), // pending, completed, failed
  createdAt: timestamp("created_at").notNull().defaultNow(),
});

// Rental Distributions table
export const rentalDistributions = pgTable("rental_distributions", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  propertyId: varchar("property_id").notNull().references(() => properties.id),
  quarter: integer("quarter").notNull(), // 1-4
  year: integer("year").notNull(),
  grossRent: decimal("gross_rent", { precision: 12, scale: 2 }).notNull(),
  managementFee: decimal("management_fee", { precision: 12, scale: 2 }).notNull(),
  performanceFee: decimal("performance_fee", { precision: 12, scale: 2 }).notNull(),
  netDistribution: decimal("net_distribution", { precision: 12, scale: 2 }).notNull(),
  distributionDate: timestamp("distribution_date").notNull(),
  createdAt: timestamp("created_at").notNull().defaultNow(),
});

// Marketplace Listings table (StakeOne)
export const marketplaceListings = pgTable("marketplace_listings", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  propertyId: varchar("property_id").notNull().references(() => properties.id),
  sellerId: varchar("seller_id").notNull().references(() => users.id),
  sharesForSale: integer("shares_for_sale").notNull(),
  pricePerShare: decimal("price_per_share", { precision: 10, scale: 2 }).notNull(),
  status: text("status").notNull().default("active"), // active, sold, cancelled
  createdAt: timestamp("created_at").notNull().defaultNow(),
});

// Insert schemas
export const insertUserSchema = createInsertSchema(users).pick({
  username: true,
  email: true,
  password: true,
  fullName: true,
});

export const insertPropertySchema = createInsertSchema(properties).omit({
  id: true,
  createdAt: true,
  currentFunding: true,
});

export const insertInvestmentSchema = createInsertSchema(investments).omit({
  id: true,
  purchaseDate: true,
});

export const insertTransactionSchema = createInsertSchema(transactions).omit({
  id: true,
  createdAt: true,
});

export const insertRentalDistributionSchema = createInsertSchema(rentalDistributions).omit({
  id: true,
  createdAt: true,
});

export const insertMarketplaceListingSchema = createInsertSchema(marketplaceListings).omit({
  id: true,
  createdAt: true,
});

// Investment request schema
export const investmentRequestSchema = z.object({
  propertyId: z.string(),
  shares: z.number().int().positive(),
});

// Types
export type User = typeof users.$inferSelect;
export type InsertUser = z.infer<typeof insertUserSchema>;

export type Property = typeof properties.$inferSelect;
export type InsertProperty = z.infer<typeof insertPropertySchema>;

export type Investment = typeof investments.$inferSelect;
export type InsertInvestment = z.infer<typeof insertInvestmentSchema>;

export type Transaction = typeof transactions.$inferSelect;
export type InsertTransaction = z.infer<typeof insertTransactionSchema>;

export type RentalDistribution = typeof rentalDistributions.$inferSelect;
export type InsertRentalDistribution = z.infer<typeof insertRentalDistributionSchema>;

export type MarketplaceListing = typeof marketplaceListings.$inferSelect;
export type InsertMarketplaceListing = z.infer<typeof insertMarketplaceListingSchema>;

export type InvestmentRequest = z.infer<typeof investmentRequestSchema>;
