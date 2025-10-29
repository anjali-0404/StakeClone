import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { z } from "zod";
import { investmentRequestSchema } from "@shared/schema";

const DEMO_USER_ID = "demo-user-1"; // For demo purposes

export async function registerRoutes(app: Express): Promise<Server> {
  // Properties endpoints
  app.get("/api/properties", async (req, res) => {
    try {
      const properties = await storage.getAllProperties();
      res.json(properties);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch properties" });
    }
  });

  app.get("/api/properties/:id", async (req, res) => {
    try {
      const property = await storage.getProperty(req.params.id);
      if (!property) {
        return res.status(404).json({ error: "Property not found" });
      }
      res.json(property);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch property" });
    }
  });

  app.post("/api/properties/:id/invest", async (req, res) => {
    try {
      const propertyId = req.params.id;
      const result = investmentRequestSchema.safeParse(req.body);

      if (!result.success) {
        return res.status(400).json({ error: result.error.errors });
      }

      const { shares } = result.data;

      const property = await storage.getProperty(propertyId);
      if (!property) {
        return res.status(404).json({ error: "Property not found" });
      }

      if (property.availableShares < shares) {
        return res.status(400).json({ error: "Not enough shares available" });
      }

      const pricePerShare = Number(property.pricePerShare);
      const investmentAmount = pricePerShare * shares;
      const acquisitionFee = investmentAmount * 0.015;
      const totalInvestment = investmentAmount + acquisitionFee;

      // Create investment
      const investment = await storage.createInvestment({
        userId: DEMO_USER_ID,
        propertyId,
        sharesOwned: shares,
        totalInvested: investmentAmount.toString(),
        currentValue: investmentAmount.toString(),
      });

      // Create transaction
      await storage.createTransaction({
        userId: DEMO_USER_ID,
        propertyId,
        type: "investment",
        amount: totalInvestment.toString(),
        sharesTransacted: shares,
        description: `Investment in ${property.name}`,
        status: "completed",
      });

      // Update property funding
      await storage.updatePropertyFunding(propertyId, investmentAmount, shares);

      res.json({
        success: true,
        investment,
        message: "Investment successful",
      });
    } catch (error) {
      console.error("Investment error:", error);
      res.status(500).json({ error: "Failed to process investment" });
    }
  });

  // Investment endpoints
  app.get("/api/investments", async (req, res) => {
    try {
      const investments = await storage.getInvestmentsByUser(DEMO_USER_ID);
      res.json(investments);
    } catch (error) {
      console.error("Error fetching investments:", error);
      res.status(500).json({ error: "Failed to fetch investments" });
    }
  });

  // Transaction endpoints
  app.get("/api/transactions", async (req, res) => {
    try {
      const transactions = await storage.getTransactionsByUser(DEMO_USER_ID);
      res.json(transactions);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch transactions" });
    }
  });

  // Marketplace endpoints
  app.get("/api/marketplace/listings", async (req, res) => {
    try {
      const listings = await storage.getAllMarketplaceListings();
      res.json(listings);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch marketplace listings" });
    }
  });

  app.post("/api/marketplace/listings", async (req, res) => {
    try {
      const listingSchema = z.object({
        propertyId: z.string(),
        sharesForSale: z.number().int().positive(),
        pricePerShare: z.string(),
      });

      const result = listingSchema.safeParse(req.body);

      if (!result.success) {
        return res.status(400).json({ error: result.error.errors });
      }

      const { propertyId, sharesForSale, pricePerShare } = result.data;

      // Validate property exists
      const property = await storage.getProperty(propertyId);
      if (!property) {
        return res.status(404).json({ error: "Property not found" });
      }

      // Create listing
      const listing = await storage.createMarketplaceListing({
        propertyId,
        sellerId: DEMO_USER_ID,
        sharesForSale,
        pricePerShare,
        status: "active",
      });

      res.json({
        success: true,
        listing,
        message: "Listing created successfully",
      });
    } catch (error) {
      console.error("Create listing error:", error);
      res.status(500).json({ error: "Failed to create listing" });
    }
  });

  // User/Dashboard endpoints
  app.get("/api/user/profile", async (req, res) => {
    try {
      const user = await storage.getUser(DEMO_USER_ID);
      if (!user) {
        return res.status(404).json({ error: "User not found" });
      }

      // Remove sensitive data
      const { password, ...safeUser } = user;
      res.json(safeUser);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch user profile" });
    }
  });

  const httpServer = createServer(app);

  return httpServer;
}
