# VoyageCraft — Customer Travel Website (`Travel_web`)

An independent, customer-facing luxury travel booking application built with **Angular 21 (Standalone Components)** and **PrimeNG 21**.

---

## 🚀 Pages & Sections

1. **Home (`/`)**:
   - Hero banner with inspiring travel imagery
   - Destination search bar (location, experience, travel date, guests)
   - Popular Destinations visual cards
   - Featured Tour Packages
   - Why Choose Us feature pillars
   - Recommended Trips / Best Sellers
   - Customer Testimonials
   - Luxury Footer with newsletter subscription

2. **Destinations (`/destinations`)**:
   - Comprehensive destination listing
   - Keyword search
   - Category filter pills (Beach, Mountain, Cultural, Adventure, Luxury)
   - Region filter pills (Europe, Asia, Americas, Africa)
   - Pricing from, tour count, and star ratings

3. **Tour Packages (`/packages`)**:
   - Tour package catalog
   - Left filter sidebar: Keyword search, category, destination dropdown, price slider ($1,000–$5,000), duration slider
   - Sort dropdown: Featured, Price (Low-High), Price (High-Low), Highest Rated, Duration
   - Package cards with duration badges, tags, pricing, and discount indicators

4. **Package Details (`/packages/:id`)**:
   - High-resolution hero banner with destination tag and breadcrumbs
   - Interactive photo gallery thumbnail strip
   - Expedition overview and fast-fact highlights
   - Day-wise detailed itinerary with meal and lodging details
   - Included and excluded facilities checklist
   - Verified guest reviews with ratings
   - Sticky booking summary card with "Book This Journey" CTA

5. **Reservations & Booking (`/booking`)**:
   - Expedition selection and travel date picker
   - Lead traveler contact form (with reactive validation)
   - Dynamic price calculator: Base price, Subtotal, Taxes (10%), Group discounts, and Grand Total
   - Dummy payment UI (Credit Card, PayPal Mock, UPI)
   - Guaranteed booking confirmation modal

---

## 📁 Project Folder Structure

The project follows the standard Angular Enterprise Architecture (`Core`, `Layout`, `Shared`, `Pages`):

```text
Travel_web/
├── public/                     # Static assets (images, icons, etc.)
│   ├── icons/
│   └── images/
├── src/
│   ├── app/
│   │   ├── core/               # Singleton services, models, constants, mock data
│   │   │   ├── constants/      # App-wide constants (app.constants.ts)
│   │   │   ├── mock-data/      # Mock dataset arrays
│   │   │   ├── models/         # TypeScript interfaces & domain models
│   │   │   ├── services/       # State and data services
│   │   │   └── index.ts        # Core barrel exports
│   │   ├── layout/             # Shell layout components
│   │   │   ├── navbar/         # Luxury navigation bar component
│   │   │   ├── footer/         # Footer with concierge & quick links
│   │   │   └── index.ts        # Layout barrel exports
│   │   ├── pages/              # Routed feature page components
│   │   │   ├── home/           # Landing page
│   │   │   ├── destinations/   # Destination explorer page
│   │   │   ├── packages/       # Tour package catalog & filters
│   │   │   ├── package-details/# Deep-dive itinerary & reviews
│   │   │   ├── booking/        # Interactive reservation & payment form
│   │   │   └── index.ts        # Pages barrel exports
│   │   ├── shared/             # Reusable UI components & utilities
│   │   │   ├── components/     # Cards, badges, UI elements
│   │   │   │   ├── destination-card/
│   │   │   │   └── package-card/
│   │   │   └── index.ts        # Shared barrel exports
│   │   ├── app.component.html  # Main application template
│   │   ├── app.component.scss  # Main application styling
│   │   ├── app.component.ts    # Root standalone component
│   │   ├── app.config.ts       # Application routing & PrimeNG setup
│   │   └── app.routes.ts       # Route declarations
│   ├── environments/           # Environment configurations
│   ├── index.html              # HTML entry point
│   ├── main.ts                 # Bootstrap entry point
│   └── styles.scss             # Global design tokens and utilities
├── angular.json
├── package.json
└── tsconfig.json               # Configured with clean path aliases (@core, @layout, @shared, @pages)
```

---

## 🏃 Running the Application

From the `Travel_web` folder:

```bash
npm start
```

Or with Angular CLI:
```bash
ng serve --port 4200 --open
```

Application will run at `http://localhost:4200`.

