# GetStake.com - Dubai Real Estate Investment Platform

## Overview

GetStake is a fractional real estate investment platform that enables investors to purchase shares in Dubai properties starting from AED 500. The platform is regulated by the Dubai Financial Services Authority (DFSA) and operates through Special Purpose Vehicles (SPVs) to tokenize property ownership. It features a primary marketplace for property investments and StakeOne, a secondary marketplace for trading existing shares.

The application is built as a full-stack web platform with a React frontend using shadcn/ui components and an Express.js backend with PostgreSQL database via Drizzle ORM.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Framework & Build System:**
- React 18 with TypeScript for type-safe component development
- Vite as the build tool and development server with hot module replacement
- Wouter for lightweight client-side routing instead of React Router

**UI Component System:**
- shadcn/ui component library built on Radix UI primitives
- Tailwind CSS for styling with custom design tokens following the "new-york" style preset
- Class Variance Authority (CVA) for component variant management
- Custom theme system supporting light/dark modes with CSS variables

**Design Principles:**
- Premium fintech aesthetic inspired by Stripe, Robinhood, and Coinbase
- Trust-first approach emphasizing regulatory compliance and financial transparency
- Typography: Inter/DM Sans for data, Playfair Display/Crimson Pro for luxury accent
- Tabular numbers for financial data alignment

**State Management:**
- TanStack Query (React Query) for server state management and caching
- React Hook Form with Zod validation for form handling
- Local React state for UI-specific concerns

### Backend Architecture

**Server Framework:**
- Express.js with TypeScript for API routes
- RESTful API design pattern
- Session-based approach (infrastructure present via connect-pg-simple)

**API Structure:**
- `/api/properties` - Property listing and details
- `/api/investments` - User investment records
- `/api/transactions` - Transaction history
- `/api/marketplace/listings` - Secondary market listings (StakeOne)

**Data Flow:**
- Client makes requests via TanStack Query's fetch wrapper
- Express routes handle business logic and database operations
- In-memory storage interface with planned database migration

### Data Storage

**Database:**
- PostgreSQL via Neon serverless database (@neondatabase/serverless)
- Drizzle ORM for type-safe database queries and migrations
- Schema-first approach with Zod validation derived from Drizzle schema

**Data Models:**
- Users: Authentication, KYC status, portfolio tracking
- Properties: Real estate assets with funding status, shares, yields
- Investments: User ownership records linking users to properties
- Transactions: Financial movement tracking
- RentalDistributions: Quarterly dividend payments
- MarketplaceListings: Secondary market share offerings

**Design Decisions:**
- Decimal types for all financial values to ensure precision
- UUID primary keys for distributed system compatibility
- Timestamps for audit trails
- Status enums for workflow management (pending/verified, active/funded)

### External Dependencies

**UI Component Libraries:**
- @radix-ui/* - Headless accessible UI primitives (20+ components)
- embla-carousel-react - Touch-enabled carousel component
- recharts - Data visualization and charting library
- lucide-react - Icon library
- vaul - Drawer component library
- date-fns - Date manipulation and formatting

**Database & Backend:**
- @neondatabase/serverless - Serverless PostgreSQL driver
- drizzle-orm - TypeScript ORM
- drizzle-zod - Schema to Zod validation conversion
- connect-pg-simple - PostgreSQL session store

**Form Management:**
- react-hook-form - Form state and validation
- @hookform/resolvers - Validation schema resolvers
- zod - Runtime type validation

**Development Tools:**
- @replit/vite-plugin-* - Replit-specific development tooling
- esbuild - Server-side bundling for production
- tsx - TypeScript execution for development

**Authentication & Security:**
- Session management infrastructure present but not fully implemented
- KYC verification workflow included in UI

**Asset Management:**
- Static assets served from `/attached_assets/generated_images/`
- Property images: luxury apartments, villas, penthouses
- Hero imagery for marketing pages

**Key Architectural Trade-offs:**
- Chose Wouter over React Router for smaller bundle size
- Selected Drizzle ORM over Prisma for better TypeScript inference
- Used in-memory storage initially with database schema ready for migration
- Implemented server-side rendering prep via Vite SSR setup
- Opted for session-based auth infrastructure (ready to implement vs JWT)