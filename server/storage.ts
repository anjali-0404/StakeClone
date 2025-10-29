import {
  type User,
  type InsertUser,
  type Property,
  type InsertProperty,
  type Investment,
  type InsertInvestment,
  type Transaction,
  type InsertTransaction,
  type RentalDistribution,
  type InsertRentalDistribution,
  type MarketplaceListing,
  type InsertMarketplaceListing,
} from "@shared/schema";
import { randomUUID } from "crypto";

// Image paths for properties
const apartmentImage = "/attached_assets/generated_images/Luxury_apartment_interior_15288fdb.png";
const villaImage = "/attached_assets/generated_images/Dubai_villa_exterior_f87a5db8.png";
const penthouseImage = "/attached_assets/generated_images/Penthouse_with_city_view_a36bd46e.png";

export interface IStorage {
  // User operations
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;

  // Property operations
  getAllProperties(): Promise<Property[]>;
  getProperty(id: string): Promise<Property | undefined>;
  createProperty(property: InsertProperty): Promise<Property>;
  updatePropertyFunding(id: string, amount: number, shares: number): Promise<void>;

  // Investment operations
  getInvestmentsByUser(userId: string): Promise<(Investment & { property: Property })[]>;
  getInvestment(id: string): Promise<Investment | undefined>;
  createInvestment(investment: InsertInvestment): Promise<Investment>;

  // Transaction operations
  getTransactionsByUser(userId: string): Promise<Transaction[]>;
  createTransaction(transaction: InsertTransaction): Promise<Transaction>;

  // Rental Distribution operations
  getRentalDistributionsByProperty(propertyId: string): Promise<RentalDistribution[]>;
  createRentalDistribution(distribution: InsertRentalDistribution): Promise<RentalDistribution>;

  // Marketplace Listing operations
  getAllMarketplaceListings(): Promise<(MarketplaceListing & { property: Property })[]>;
  getMarketplaceListing(id: string): Promise<MarketplaceListing | undefined>;
  createMarketplaceListing(listing: InsertMarketplaceListing): Promise<MarketplaceListing>;
}

export class MemStorage implements IStorage {
  private users: Map<string, User>;
  private properties: Map<string, Property>;
  private investments: Map<string, Investment>;
  private transactions: Map<string, Transaction>;
  private rentalDistributions: Map<string, RentalDistribution>;
  private marketplaceListings: Map<string, MarketplaceListing>;

  constructor() {
    this.users = new Map();
    this.properties = new Map();
    this.investments = new Map();
    this.transactions = new Map();
    this.rentalDistributions = new Map();
    this.marketplaceListings = new Map();

    // Seed with demo data
    this.seedData();
  }

  private seedData() {
    // Create demo user
    const demoUser: User = {
      id: "demo-user-1",
      username: "demo@getstake.com",
      email: "demo@getstake.com",
      password: "hashed_password",
      fullName: "Demo Investor",
      kycStatus: "verified",
      totalInvested: "45000",
      portfolioValue: "47250",
      createdAt: new Date("2024-01-15"),
    };
    this.users.set(demoUser.id, demoUser);

    // Create demo properties
    const properties: Omit<Property, "id" | "createdAt">[] = [
      {
        name: "Marina Pearl Residence",
        location: "Dubai Marina",
        description: "Luxury waterfront apartment with stunning marina views. This premium property features floor-to-ceiling windows, modern finishes, and access to world-class amenities including infinity pool, gym, and concierge services.",
        type: "apartment",
        totalValue: "2500000",
        pricePerShare: "250",
        minInvestment: "500",
        targetYield: "7.5",
        currentFunding: "2125000",
        totalShares: 10000,
        availableShares: 1500,
        imageUrl: apartmentImage,
        status: "active",
        featured: true,
      },
      {
        name: "Palm Jumeirah Villa",
        location: "Palm Jumeirah",
        description: "Exclusive beachfront villa on the iconic Palm Jumeirah. Features private beach access, infinity pool, 5 bedrooms, and panoramic views of the Arabian Gulf. A true luxury investment opportunity.",
        type: "villa",
        totalValue: "8500000",
        pricePerShare: "850",
        minInvestment: "500",
        targetYield: "6.8",
        currentFunding: "7650000",
        totalShares: 10000,
        availableShares: 1000,
        imageUrl: villaImage,
        status: "active",
        featured: true,
      },
      {
        name: "Downtown Penthouse",
        location: "Downtown Dubai",
        description: "Ultra-luxury penthouse with unobstructed views of Burj Khalifa. Featuring marble floors, designer kitchen, private terrace, and smart home automation. Located in the heart of Dubai's business district.",
        type: "penthouse",
        totalValue: "12000000",
        pricePerShare: "1200",
        minInvestment: "500",
        targetYield: "6.2",
        currentFunding: "10800000",
        totalShares: 10000,
        availableShares: 1000,
        imageUrl: penthouseImage,
        status: "active",
        featured: false,
      },
      {
        name: "Business Bay Tower",
        location: "Business Bay",
        description: "Modern apartment in prime Business Bay location. Perfect for young professionals, featuring contemporary design, canal views, and easy access to metro. Strong rental demand ensures consistent returns.",
        type: "apartment",
        totalValue: "1800000",
        pricePerShare: "180",
        minInvestment: "500",
        targetYield: "7.8",
        currentFunding: "1620000",
        totalShares: 10000,
        availableShares: 1000,
        imageUrl: apartmentImage,
        status: "active",
        featured: false,
      },
      {
        name: "JBR Beach Apartment",
        location: "Jumeirah Beach Residence",
        description: "Beachfront living at its finest. This apartment offers direct beach access, stunning sea views, and proximity to The Walk - Dubai's premier outdoor shopping and dining destination.",
        type: "apartment",
        totalValue: "3200000",
        pricePerShare: "320",
        minInvestment: "500",
        targetYield: "7.2",
        currentFunding: "2880000",
        totalShares: 10000,
        availableShares: 1000,
        imageUrl: apartmentImage,
        status: "active",
        featured: false,
      },
      {
        name: "Emirates Hills Villa",
        location: "Emirates Hills",
        description: "Prestigious villa in Dubai's most exclusive gated community. Features championship golf course views, private pool, landscaped gardens, and 24/7 security. The ultimate in luxury living.",
        type: "villa",
        totalValue: "15000000",
        pricePerShare: "1500",
        minInvestment: "500",
        targetYield: "5.8",
        currentFunding: "15000000",
        totalShares: 10000,
        availableShares: 0,
        imageUrl: villaImage,
        status: "funded",
        featured: false,
      },
    ];

    properties.forEach((prop) => {
      const id = randomUUID();
      const property: Property = {
        ...prop,
        id,
        createdAt: new Date(Date.now() - Math.random() * 90 * 24 * 60 * 60 * 1000),
      };
      this.properties.set(id, property);

      // Create demo investments for user
      if (prop.name === "Marina Pearl Residence") {
        const investmentId = randomUUID();
        const investment: Investment = {
          id: investmentId,
          userId: demoUser.id,
          propertyId: id,
          sharesOwned: 80,
          totalInvested: "20000",
          currentValue: "21000",
          purchaseDate: new Date("2024-02-01"),
        };
        this.investments.set(investmentId, investment);

        // Add investment transaction
        const txId = randomUUID();
        this.transactions.set(txId, {
          id: txId,
          userId: demoUser.id,
          propertyId: id,
          type: "investment",
          amount: "20000",
          sharesTransacted: 80,
          description: "Investment in Marina Pearl Residence",
          status: "completed",
          createdAt: new Date("2024-02-01"),
        });
      }

      if (prop.name === "Business Bay Tower") {
        const investmentId = randomUUID();
        const investment: Investment = {
          id: investmentId,
          userId: demoUser.id,
          propertyId: id,
          sharesOwned: 100,
          totalInvested: "18000",
          currentValue: "18900",
          purchaseDate: new Date("2024-03-15"),
        };
        this.investments.set(investmentId, investment);

        // Add investment transaction
        const txId = randomUUID();
        this.transactions.set(txId, {
          id: txId,
          userId: demoUser.id,
          propertyId: id,
          type: "investment",
          amount: "18000",
          sharesTransacted: 100,
          description: "Investment in Business Bay Tower",
          status: "completed",
          createdAt: new Date("2024-03-15"),
        });
      }

      if (prop.name === "JBR Beach Apartment") {
        const investmentId = randomUUID();
        const investment: Investment = {
          id: investmentId,
          userId: demoUser.id,
          propertyId: id,
          sharesOwned: 20,
          totalInvested: "6400",
          currentValue: "6720",
          purchaseDate: new Date("2024-04-01"),
        };
        this.investments.set(investmentId, investment);

        // Add investment transaction
        const txId = randomUUID();
        this.transactions.set(txId, {
          id: txId,
          userId: demoUser.id,
          propertyId: id,
          type: "investment",
          amount: "6400",
          sharesTransacted: 20,
          description: "Investment in JBR Beach Apartment",
          status: "completed",
          createdAt: new Date("2024-04-01"),
        });
      }
    });

    // Add rental income transactions
    const rentalTx1 = randomUUID();
    this.transactions.set(rentalTx1, {
      id: rentalTx1,
      userId: demoUser.id,
      propertyId: Array.from(this.properties.values()).find(p => p.name === "Marina Pearl Residence")?.id || "",
      type: "rental_income",
      amount: "375",
      sharesTransacted: null,
      description: "Q1 2024 Rental Distribution - Marina Pearl Residence",
      status: "completed",
      createdAt: new Date("2024-04-01"),
    });

    const rentalTx2 = randomUUID();
    this.transactions.set(rentalTx2, {
      id: rentalTx2,
      userId: demoUser.id,
      propertyId: Array.from(this.properties.values()).find(p => p.name === "Business Bay Tower")?.id || "",
      type: "rental_income",
      amount: "350",
      sharesTransacted: null,
      description: "Q1 2024 Rental Distribution - Business Bay Tower",
      status: "completed",
      createdAt: new Date("2024-04-01"),
    });

    // Create marketplace listings
    const activeProperties = Array.from(this.properties.values()).filter(p => p.status === "active");
    if (activeProperties.length > 0) {
      const listing1Id = randomUUID();
      this.marketplaceListings.set(listing1Id, {
        id: listing1Id,
        propertyId: activeProperties[0].id,
        sellerId: demoUser.id,
        sharesForSale: 50,
        pricePerShare: activeProperties[0].pricePerShare,
        status: "active",
        createdAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000),
      });

      if (activeProperties.length > 1) {
        const listing2Id = randomUUID();
        this.marketplaceListings.set(listing2Id, {
          id: listing2Id,
          propertyId: activeProperties[1].id,
          sellerId: demoUser.id,
          sharesForSale: 30,
          pricePerShare: activeProperties[1].pricePerShare,
          status: "active",
          createdAt: new Date(Date.now() - 10 * 24 * 60 * 60 * 1000),
        });
      }
    }
  }

  // User operations
  async getUser(id: string): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(
      (user) => user.username === username
    );
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = randomUUID();
    const user: User = {
      ...insertUser,
      id,
      kycStatus: "pending",
      totalInvested: "0",
      portfolioValue: "0",
      createdAt: new Date(),
    };
    this.users.set(id, user);
    return user;
  }

  // Property operations
  async getAllProperties(): Promise<Property[]> {
    return Array.from(this.properties.values()).sort((a, b) => {
      // Sort by featured first, then by creation date
      if (a.featured && !b.featured) return -1;
      if (!a.featured && b.featured) return 1;
      return b.createdAt.getTime() - a.createdAt.getTime();
    });
  }

  async getProperty(id: string): Promise<Property | undefined> {
    return this.properties.get(id);
  }

  async createProperty(insertProperty: InsertProperty): Promise<Property> {
    const id = randomUUID();
    const property: Property = {
      ...insertProperty,
      id,
      currentFunding: "0",
      status: "active",
      createdAt: new Date(),
    };
    this.properties.set(id, property);
    return property;
  }

  async updatePropertyFunding(id: string, amount: number, shares: number): Promise<void> {
    const property = this.properties.get(id);
    if (property) {
      property.currentFunding = (Number(property.currentFunding) + amount).toString();
      property.availableShares = property.availableShares - shares;
      if (property.availableShares <= 0) {
        property.status = "funded";
      }
      this.properties.set(id, property);
    }
  }

  // Investment operations
  async getInvestmentsByUser(userId: string): Promise<(Investment & { property: Property })[]> {
    const userInvestments = Array.from(this.investments.values())
      .filter((inv) => inv.userId === userId);

    return userInvestments.map((inv) => {
      const property = this.properties.get(inv.propertyId);
      if (!property) {
        throw new Error(`Property ${inv.propertyId} not found`);
      }
      return { ...inv, property };
    });
  }

  async getInvestment(id: string): Promise<Investment | undefined> {
    return this.investments.get(id);
  }

  async createInvestment(insertInvestment: InsertInvestment): Promise<Investment> {
    const id = randomUUID();
    const investment: Investment = {
      ...insertInvestment,
      id,
      purchaseDate: new Date(),
    };
    this.investments.set(id, investment);
    return investment;
  }

  // Transaction operations
  async getTransactionsByUser(userId: string): Promise<Transaction[]> {
    return Array.from(this.transactions.values())
      .filter((tx) => tx.userId === userId)
      .sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime());
  }

  async createTransaction(insertTransaction: InsertTransaction): Promise<Transaction> {
    const id = randomUUID();
    const transaction: Transaction = {
      ...insertTransaction,
      id,
      status: insertTransaction.status || "completed",
      createdAt: new Date(),
    };
    this.transactions.set(id, transaction);
    return transaction;
  }

  // Rental Distribution operations
  async getRentalDistributionsByProperty(propertyId: string): Promise<RentalDistribution[]> {
    return Array.from(this.rentalDistributions.values())
      .filter((rd) => rd.propertyId === propertyId)
      .sort((a, b) => b.distributionDate.getTime() - a.distributionDate.getTime());
  }

  async createRentalDistribution(insertDistribution: InsertRentalDistribution): Promise<RentalDistribution> {
    const id = randomUUID();
    const distribution: RentalDistribution = {
      ...insertDistribution,
      id,
      createdAt: new Date(),
    };
    this.rentalDistributions.set(id, distribution);
    return distribution;
  }

  // Marketplace Listing operations
  async getAllMarketplaceListings(): Promise<(MarketplaceListing & { property: Property })[]> {
    const activeListings = Array.from(this.marketplaceListings.values())
      .filter((listing) => listing.status === "active");

    return activeListings.map((listing) => {
      const property = this.properties.get(listing.propertyId);
      if (!property) {
        throw new Error(`Property ${listing.propertyId} not found`);
      }
      return { ...listing, property };
    }).sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime());
  }

  async getMarketplaceListing(id: string): Promise<MarketplaceListing | undefined> {
    return this.marketplaceListings.get(id);
  }

  async createMarketplaceListing(insertListing: InsertMarketplaceListing): Promise<MarketplaceListing> {
    const id = randomUUID();
    const listing: MarketplaceListing = {
      ...insertListing,
      id,
      status: insertListing.status || "active",
      createdAt: new Date(),
    };
    this.marketplaceListings.set(id, listing);
    return listing;
  }
}

export const storage = new MemStorage();
