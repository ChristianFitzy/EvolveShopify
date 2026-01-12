# Architecture Overview

## System Design

EvolveShopify is built as a distributed system with the following components:

```
┌─────────────────────────────────────────────────────────┐
│                    Shopify Store                         │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐  │
│  │ Custom Theme │  │  Admin App   │  │ Storefront   │  │
│  │  (Liquid)    │  │   (React)    │  │  Components  │  │
│  └──────┬───────┘  └──────┬───────┘  └──────┬───────┘  │
└─────────┼──────────────────┼──────────────────┼─────────┘
          │                  │                  │
          └──────────────────┼──────────────────┘
                             │
                   ┌─────────▼─────────┐
                   │   Backend API     │
                   │   (Node/Express)  │
                   └─────────┬─────────┘
                             │
                   ┌─────────▼─────────┐
                   │   PostgreSQL      │
                   │   Database        │
                   └───────────────────┘
```

## Components

### 1. Backend API

**Technology**: Node.js, Express, TypeScript
**Port**: 3000
**Purpose**: Central data management and business logic

**Endpoints**:
- `/api/v1/vehicles` - Vehicle database operations
- `/api/v1/fitments` - Fitment data management
- `/api/v1/products` - Product synchronization
- `/api/v1/garage` - Customer garage management

**Key Features**:
- RESTful API design
- Database connection pooling
- Error handling middleware
- Request validation

### 2. Database Schema

**Technology**: PostgreSQL
**Purpose**: Persistent data storage

**Core Tables**:
- `vehicle_makes` - Manufacturer names
- `vehicle_models` - Vehicle models
- `vehicle_submodels` - Trim levels
- `vehicle_engines` - Engine configurations
- `vehicles` - Complete vehicle records
- `products` - Shopify product references
- `fitments` - Product-to-vehicle compatibility
- `customer_garages` - Saved customer vehicles

**Indexes**: Optimized for common query patterns

### 3. Fitment Engine

**Technology**: TypeScript
**Purpose**: Core fitment matching logic

**Classes**:
- `FitmentMatcher` - Vehicle-to-product matching
- `FitmentValidator` - Data validation
- `FitmentQuery` - Data querying utilities

**Features**:
- Year range matching
- Make/model/submodel comparison
- Engine compatibility checks
- Universal fitment support

### 4. Admin App

**Technology**: React, Shopify Polaris, Vite
**Port**: 3001
**Purpose**: Merchant-facing management interface

**Pages**:
- Dashboard - Overview and quick actions
- Products - Product catalog management
- Vehicles - Vehicle database browser
- Fitments - Fitment data editor
- Import - Bulk data import tools

### 5. Storefront Components

**Technology**: React, TypeScript
**Purpose**: Customer-facing UI components

**Components**:
- `VehicleSelector` - Year/Make/Model dropdowns
- `FitmentBadge` - Product compatibility indicator
- `VehicleGarage` - Saved vehicles display

### 6. Shopify Theme

**Technology**: Liquid, JavaScript, CSS
**Purpose**: Store frontend integration

**Features**:
- Vehicle selector widget
- Fitment badges on product pages
- Garage functionality
- Responsive design

## Data Flow

### Vehicle Selection Flow

1. Customer selects year → API fetches available makes
2. Customer selects make → API fetches available models
3. Customer selects model → Vehicle object created
4. Vehicle saved to browser localStorage
5. All product pages check fitment against selected vehicle

### Fitment Check Flow

1. Product page loads with product ID
2. Check for selected vehicle in localStorage
3. If vehicle exists, POST to `/api/v1/fitments/check`
4. API queries fitment table for matches
5. Return fitment status (fits/no-fit/unknown)
6. Display appropriate badge on product page

### Admin Fitment Creation Flow

1. Merchant selects product in admin app
2. Add fitment with year range, make, model
3. POST to `/api/v1/fitments`
4. Backend validates and saves to database
5. Fitment immediately available for matching

## Security Considerations

1. **API Authentication**: Implement Shopify HMAC validation
2. **Rate Limiting**: Prevent abuse of API endpoints
3. **Input Validation**: All user input sanitized
4. **SQL Injection**: Parameterized queries only
5. **CORS**: Restricted to Shopify domains

## Scalability

### Current Capacity
- Handles 100K+ vehicles
- Supports 10K+ products
- Sub-second fitment checks

### Future Improvements
- Redis caching for frequent queries
- Database read replicas
- CDN for static assets
- GraphQL API for complex queries

## Monitoring & Logging

### Recommended Tools
- Application: Winston or Pino for logging
- Database: pgBadger for query analysis
- API: New Relic or Datadog for monitoring
- Errors: Sentry for error tracking

### Key Metrics
- API response times
- Database query performance
- Fitment check accuracy
- User engagement with vehicle selector

## Deployment

### Backend
- Deploy to Heroku, Railway, or AWS
- Environment variables configured
- Database connection secured
- Auto-scaling enabled

### Apps
- Build production bundles
- Host on Vercel, Netlify, or CDN
- HTTPS required

### Theme
- Use Shopify CLI for deployment
- Version control theme files
- Test in development store first

## Development Workflow

1. **Local Development**: Use `pnpm dev` for hot reload
2. **Testing**: Write unit tests for fitment engine
3. **Code Review**: Review all database schema changes
4. **Deployment**: Use CI/CD pipeline
5. **Monitoring**: Check logs after deployment
