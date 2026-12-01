# VoyageCraft — Admin Dashboard (`travel_admin`)

An independent, enterprise-grade Travel Management Dashboard built with **Angular 21 (Standalone Components)** and **PrimeNG 21**.

---

## 🚀 Management Modules

1. **Authentication (`/login`, `/forgot-password`)**:
   - Modern login interface with toggle password visibility
   - Demo Credentials:
     - **Email:** `admin@voyagecraft.com`
     - **Password:** `Admin@2026`

2. **Dashboard (`/admin/dashboard`)**:
   - 4 Key Performance Metric KPI cards (Total Bookings, Revenue, Customers, Active Packages)
   - Annual Revenue Trend Line Chart (PrimeNG Chart.js)
   - Booking Status Distribution Doughnut Chart
   - Recent Bookings data table
   - Live activity feed & top destinations list

3. **Destinations Management (`/admin/destinations`)**:
   - PrimeNG Table with pagination, search, and sorting
   - Reactive Form Add/Edit dialog
   - Destination dossier view dialog
   - Delete confirmation dialog

4. **Tour Packages Management (`/admin/packages`)**:
   - Tour package catalog with destination selectors, duration, pricing, and active status
   - Add/Edit package form dialog
   - View overview modal
   - Delete confirmation dialog

5. **Bookings & Reservations Ledger (`/admin/bookings`)**:
   - Full booking ledger with status tags (`Confirmed`, `Pending`, `Completed`, `Cancelled`)
   - Reservation dossier modal with traveler contacts and special requests
   - Direct status transition actions

6. **Customers Directory (`/admin/customers`)**:
   - Registered customer records with lifetime spend and country origin
   - Customer dossier view modal
   - One-click VIP membership toggle

7. **Reviews Moderation (`/admin/reviews`)**:
   - Traveler feedback moderation queue
   - Star rating audit
   - One-click Approve & Flag actions
   - Concierge reply modal

8. **Settings (`/admin/settings`)**:
   - Platform brand variables, support hotline, currencies
   - Administrator profile management
   - System notification preferences

---

## 🏃 Running the Application

From the `travel_admin` folder:

```bash
npm start
```

Or with Angular CLI:
```bash
ng serve --port 4200 --open
```

Application will run at `http://localhost:4200`.
Demo login credentials: `admin@voyagecraft.com` / `Admin@2026`.

