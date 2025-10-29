# GetStake.com Replica - Design Guidelines

## Design Approach

**Hybrid Approach: Financial Premium Reference**
Drawing inspiration from premium fintech platforms (Stripe's clarity, Robinhood's approachability, Coinbase's trust indicators) while maintaining the professional gravitas required for real estate investment. This platform demands both visual appeal to attract investors and functional clarity to convey complex financial data.

**Design Principles:**
1. **Trust First** - Every element should reinforce credibility and regulatory compliance
2. **Data Clarity** - Financial information must be immediately understandable
3. **Premium Positioning** - Dubai luxury real estate requires elevated aesthetics
4. **Informed Decisions** - Investors need complete transparency to commit capital

---

## Typography System

**Font Selection:**
- **Primary:** Inter or DM Sans (via Google Fonts CDN) - Modern, professional, excellent for financial data
- **Accent:** Playfair Display or Crimson Pro - Luxury serif for property headings, adding premium feel

**Type Scale:**
- Hero Headlines: 56px (3.5rem), bold, tracking -0.02em
- Section Headers: 36px (2.25rem), semibold
- Property Titles: 28px (1.75rem), medium
- Financial Data (Large): 32px (2rem), bold, tabular numbers
- Body Text: 16px (1rem), regular, line-height 1.6
- Small Data/Labels: 14px (0.875rem), medium
- Fine Print/Disclaimers: 12px (0.75rem), regular

**Critical:** Use tabular number variants for all financial figures to ensure alignment in tables and dashboards.

---

## Layout System

**Spacing Primitives:**
Use Tailwind units of **2, 4, 6, 8, 12, 16, 20** for consistent rhythm.
- Micro spacing: 2, 4 (tight elements, form fields)
- Standard spacing: 6, 8 (card padding, component gaps)
- Section spacing: 12, 16, 20 (between major sections, desktop py-20)

**Grid Structure:**
- **Container:** max-w-7xl with px-6 for main content areas
- **Property Cards:** Grid of 3 columns desktop (lg:grid-cols-3), 2 tablet (md:grid-cols-2), 1 mobile
- **Dashboard Layout:** Sidebar navigation (w-64) + main content area (flex-1)
- **Financial Tables:** Full-width responsive tables with horizontal scroll on mobile

---

## Component Library

### Navigation & Header
**Primary Navigation:**
- Fixed header with glass-morphism effect (backdrop-blur, semi-transparent background)
- Logo left, main nav center (Properties, StakeOne, Dashboard, About), CTA buttons right
- "Sign In" and prominent "Start Investing" button with gradient treatment
- DFSA badge/logo in header for trust indicator
- Mobile: Hamburger menu with full-screen overlay navigation

### Hero Section
**Investment Platform Hero:**
- Full-viewport hero (min-h-screen) with Dubai skyline background image (high-quality, professional photography)
- Gradient overlay (dark to transparent from bottom) for text readability
- Centered content with:
  - Main headline: "Invest in Dubai Real Estate from AED 500"
  - Subheadline: "Fractional ownership. Quarterly returns. DFSA regulated."
  - Dual CTA: "Browse Properties" (primary) + "How It Works" (secondary)
  - Trust indicators row: "DFSA Regulated | 7% Average Yield | AED 500 Minimum"
- Background buttons have blurred backdrop (backdrop-blur-sm bg-white/20)

### Property Listing Cards
**Card Structure:**
- High-quality property image (16:9 ratio) with overlay badges (e.g., "Funded 87%", "New Listing")
- Property name and location with pin icon
- Key metrics grid:
  - Price per share: AED XXX (large, bold)
  - Total value: AED X.XX million
  - Target yield: X.X% (green accent)
  - Minimum investment: AED 500
- Progress bar showing funding status
- "View Details" button (full-width, clear hierarchy)
- Hover state: Subtle lift with shadow increase (transform translateY(-4px))

### Investment Calculator
**Interactive Calculator Component:**
- Two-column layout: Input controls left, results visualization right
- Inputs:
  - Investment amount slider with AED 500 min
  - Property selection dropdown
  - Investment duration selector
- Results panel:
  - Large display of projected annual return (AED + percentage)
  - Breakdown visualization (pie chart or stacked bar):
    * Gross rental income
    * Management fees (1%)
    * Performance fees (7%)
    * Net return (highlighted)
  - "Start Investing" CTA below results

### Investment Dashboard
**Dashboard Layout:**
- Left sidebar navigation:
  * Portfolio overview
  * Properties owned
  * Rental income
  * StakeOne marketplace
  * Documents
  * Settings
- Main content area:
  * Summary cards row (4 cards): Total Invested | Portfolio Value | Total Returns | Properties Owned
  * Interactive chart showing portfolio performance over time (line chart)
  * Property holdings table with columns: Property | Shares | Investment | Current Value | Yield
  * Recent transactions list

### Financial Data Displays
**Metrics Cards:**
- White cards with subtle border and shadow
- Icon top-left (financial icons in brand accent)
- Large value display (tabular numbers, 32px)
- Label below (14px, muted)
- Percentage change indicator with arrow (green/red)

**Fee Breakdown Table:**
- Clean table design with alternating row backgrounds
- Headers: Fee Type | Description | Percentage | Amount (AED)
- Totals row highlighted with subtle background
- Sticky header on scroll for long tables

### StakeOne Marketplace
**Marketplace Interface:**
- Filter sidebar: Price range, property type, yield range, availability
- Grid of secondary market listings (similar to property cards but showing seller information)
- Buy/sell toggle for user's own shares
- Order book style display for liquid properties (bid/ask spreads)

### Trust & Compliance Elements
**Regulatory Badges:**
- DFSA logo and registration number in footer
- "Regulated by DFSA" badge in header
- Security indicators: SSL badge, secure payment logos
- Risk disclosure prominently placed before investment actions

**Social Proof Section:**
- Investor testimonials with real photos (headshots in circles)
- Statistics: "AED XXX Million Invested | X,XXX Active Investors | XX Properties"
- Press logos if applicable (Gulf News, Arabian Business, etc.)

---

## Images

**Required Images:**

1. **Hero Section:** 
   - High-resolution Dubai skyline at dusk/golden hour (Burj Khalifa, Marina, modern architecture)
   - Gradient overlay from bottom (dark) to transparent top
   - Minimum 1920x1080px, optimized for web

2. **Property Listings:**
   - Professional exterior/interior photos for each property (16:9 ratio)
   - Multiple images per property (gallery in detail pages)
   - Drone shots for luxury properties

3. **Dashboard Illustrations:**
   - Abstract financial growth graphics (optional for empty states)
   - Dubai-themed iconography where appropriate

4. **About/How It Works:**
   - Infographic-style illustrations explaining investment process
   - Team photos (founders, if available)

5. **Trust Section:**
   - DFSA official logo
   - Investor testimonial headshots (circular crops, professional)

---

## Unique Design Elements

**Dubai Premium Aesthetic:**
- Incorporate subtle gold/bronze accents (sparingly) for luxury feel
- Clean, spacious layouts reflecting modern Dubai architecture
- High-quality photography emphasizing property quality

**Data Visualization:**
- Use Chart.js or similar library via CDN for:
  * Portfolio performance line charts
  * Yield comparison bar charts  
  * Investment breakdown pie charts
- Consistent chart styling with brand colors
- Interactive tooltips on hover

**Micro-interactions:**
- Property card hover states with smooth transitions
- Calculator updates with gentle animations
- Loading states for financial data (skeleton screens)
- Success confirmations for investments (checkmark animations)

---

## Accessibility & Form Standards

- All form inputs have visible labels (not just placeholders)
- Input fields: 48px min-height for touch targets
- Error states clearly indicated with icons and text (not color alone)
- Success states with green accent and checkmark
- Focus states with visible outline (2px solid, brand color)
- Required field indicators (asterisk or "Required" label)

---

## Mobile Responsiveness

**Breakpoint Strategy:**
- Mobile-first approach
- Key breakpoints: 640px (sm), 768px (md), 1024px (lg), 1280px (xl)
- Stack multi-column layouts to single column on mobile
- Fixed bottom CTA bar on mobile property pages ("Invest Now" always accessible)
- Collapsible navigation on mobile
- Horizontal scrolling for financial tables (with scroll indicators)

---

**Final Note:** This is a financial platform where trust, clarity, and professionalism are non-negotiable. Every design decision should reinforce credibility while making complex investment data approachable for both novice and experienced investors.