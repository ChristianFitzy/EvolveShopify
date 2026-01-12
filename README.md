# EvolveShopify - Vehicle Fitment Ecosystem

A comprehensive Shopify ecosystem for managing vehicle fitment data and shared products across automotive parts and accessories.

## Project Structure

```
EvolveShopify/
├── apps/
│   ├── admin/              # Shopify Admin App for fitment management
│   └── storefront/         # Storefront App for vehicle selection
├── backend/                # API server for fitment data
├── theme/                  # Custom Shopify theme
├── packages/
│   ├── shared/            # Shared utilities and types
│   └── fitment-engine/    # Core fitment logic and algorithms
└── docs/                  # Documentation
```

## Components

### 1. Admin App
Shopify admin embedded app for managing:
- Vehicle database (Year, Make, Model, Submodel, Engine)
- Product fitment assignments
- Bulk import/export tools
- Fitment validation

### 2. Storefront App
Customer-facing application for:
- Vehicle selection interface
- Product filtering by fitment
- "Fits your vehicle" indicators
- Garage functionality (save vehicles)

### 3. Backend API
Node.js/Express API providing:
- RESTful endpoints for fitment data
- GraphQL API for complex queries
- Integration with Shopify Admin API
- Database management

### 4. Custom Theme
Shopify theme with:
- Vehicle selector integration
- Fitment-aware product pages
- Custom collection pages
- Mobile-optimized interface

### 5. Fitment Engine
Core package containing:
- Fitment matching algorithms
- Data validation logic
- Universal fitment rules
- Performance optimization

## Technology Stack

- **Frontend**: React, TypeScript, Shopify Polaris
- **Backend**: Node.js, Express, TypeScript
- **Database**: PostgreSQL with vehicle/fitment schema
- **Shopify**: Theme Kit, Admin API, Storefront API
- **Package Manager**: pnpm (monorepo)
- **Build Tools**: Vite, Turbo

## Getting Started

Documentation coming soon...

## Development Roadmap

- [ ] Set up monorepo infrastructure
- [ ] Design database schema
- [ ] Build fitment engine core
- [ ] Develop admin app
- [ ] Create storefront components
- [ ] Customize Shopify theme
- [ ] Integration testing
- [ ] Performance optimization
- [ ] Documentation
