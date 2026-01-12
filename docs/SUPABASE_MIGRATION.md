# Supabase Migration Guide

## Overview

This guide covers migrating from PostgreSQL to Supabase, which provides PostgreSQL database + Auth + Storage + Realtime capabilities.

## Why Supabase?

- **Built on PostgreSQL**: Same powerful database
- **Built-in Authentication**: User management out of the box
- **Row Level Security**: Secure multi-tenant architecture
- **Realtime Subscriptions**: Live data updates
- **Storage**: File uploads and CDN
- **Auto-generated APIs**: RESTful and GraphQL
- **Edge Functions**: Serverless functions
- **Generous Free Tier**: Perfect for development

---

## Migration Steps

### Step 1: Create Supabase Project

1. Go to [supabase.com](https://supabase.com)
2. Create new project
3. Choose region closest to your users
4. Save your project credentials:
   - Project URL
   - Anon/Public Key
   - Service Role Key (secret)
   - Database Password

### Step 2: Update Environment Variables

Update `backend/.env`:

```env
# Supabase Configuration
SUPABASE_URL=https://your-project.supabase.co
SUPABASE_ANON_KEY=your-anon-key
SUPABASE_SERVICE_KEY=your-service-role-key

# Database (for direct connections if needed)
DATABASE_URL=postgresql://postgres:password@db.your-project.supabase.co:5432/postgres
```

### Step 3: Migrate Database Schema

Create a new SQL file for Supabase migration:

**File**: `backend/src/db/supabase-schema.sql`

```sql
-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Vehicle Makes Table
CREATE TABLE IF NOT EXISTS vehicle_makes (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    name VARCHAR(100) NOT NULL UNIQUE,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Vehicle Models Table
CREATE TABLE IF NOT EXISTS vehicle_models (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    make_id UUID NOT NULL REFERENCES vehicle_makes(id) ON DELETE CASCADE,
    name VARCHAR(100) NOT NULL,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW(),
    UNIQUE(make_id, name)
);

-- Vehicle Submodels Table
CREATE TABLE IF NOT EXISTS vehicle_submodels (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    model_id UUID NOT NULL REFERENCES vehicle_models(id) ON DELETE CASCADE,
    name VARCHAR(100) NOT NULL,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW(),
    UNIQUE(model_id, name)
);

-- Vehicle Engines Table
CREATE TABLE IF NOT EXISTS vehicle_engines (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    name VARCHAR(100) NOT NULL,
    displacement DECIMAL(4,1),
    cylinders INTEGER,
    fuel_type VARCHAR(50),
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Vehicles Table
CREATE TABLE IF NOT EXISTS vehicles (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    year INTEGER NOT NULL,
    make_id UUID NOT NULL REFERENCES vehicle_makes(id),
    model_id UUID NOT NULL REFERENCES vehicle_models(id),
    submodel_id UUID REFERENCES vehicle_submodels(id),
    engine_id UUID REFERENCES vehicle_engines(id),
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW(),
    UNIQUE(year, make_id, model_id, submodel_id, engine_id)
);

-- Products Table
CREATE TABLE IF NOT EXISTS products (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    shop_id UUID NOT NULL,
    shopify_product_id VARCHAR(100) NOT NULL,
    shopify_variant_id VARCHAR(100),
    title VARCHAR(500) NOT NULL,
    sku VARCHAR(100),
    is_universal BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW(),
    UNIQUE(shop_id, shopify_product_id)
);

-- Fitments Table
CREATE TABLE IF NOT EXISTS fitments (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    product_id UUID NOT NULL REFERENCES products(id) ON DELETE CASCADE,
    year_start INTEGER NOT NULL,
    year_end INTEGER NOT NULL,
    make_id UUID NOT NULL REFERENCES vehicle_makes(id),
    model_id UUID NOT NULL REFERENCES vehicle_models(id),
    notes TEXT,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Fitment Submodels Junction
CREATE TABLE IF NOT EXISTS fitment_submodels (
    fitment_id UUID NOT NULL REFERENCES fitments(id) ON DELETE CASCADE,
    submodel_id UUID NOT NULL REFERENCES vehicle_submodels(id) ON DELETE CASCADE,
    PRIMARY KEY (fitment_id, submodel_id)
);

-- Fitment Engines Junction
CREATE TABLE IF NOT EXISTS fitment_engines (
    fitment_id UUID NOT NULL REFERENCES fitments(id) ON DELETE CASCADE,
    engine_id UUID NOT NULL REFERENCES vehicle_engines(id) ON DELETE CASCADE,
    PRIMARY KEY (fitment_id, engine_id)
);

-- Shops Table (for multi-tenant support)
CREATE TABLE IF NOT EXISTS shops (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    shopify_domain VARCHAR(255) NOT NULL UNIQUE,
    shopify_shop_id VARCHAR(100) NOT NULL UNIQUE,
    access_token TEXT NOT NULL,
    scopes TEXT,
    plan VARCHAR(50) DEFAULT 'free',
    is_active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Customer Garages Table
CREATE TABLE IF NOT EXISTS customer_garages (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    shop_id UUID NOT NULL REFERENCES shops(id) ON DELETE CASCADE,
    shopify_customer_id VARCHAR(100) NOT NULL,
    vehicle_id UUID NOT NULL REFERENCES vehicles(id) ON DELETE CASCADE,
    nickname VARCHAR(100),
    is_primary BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW(),
    UNIQUE(shop_id, shopify_customer_id, vehicle_id)
);

-- Indexes for performance
CREATE INDEX IF NOT EXISTS idx_vehicles_year ON vehicles(year);
CREATE INDEX IF NOT EXISTS idx_vehicles_make ON vehicles(make_id);
CREATE INDEX IF NOT EXISTS idx_vehicles_model ON vehicles(model_id);
CREATE INDEX IF NOT EXISTS idx_fitments_product ON fitments(product_id);
CREATE INDEX IF NOT EXISTS idx_fitments_years ON fitments(year_start, year_end);
CREATE INDEX IF NOT EXISTS idx_fitments_make ON fitments(make_id);
CREATE INDEX IF NOT EXISTS idx_fitments_model ON fitments(model_id);
CREATE INDEX IF NOT EXISTS idx_products_shop ON products(shop_id);
CREATE INDEX IF NOT EXISTS idx_products_shopify ON products(shopify_product_id);
CREATE INDEX IF NOT EXISTS idx_customer_garages_customer ON customer_garages(shop_id, shopify_customer_id);

-- Enable Row Level Security
ALTER TABLE vehicle_makes ENABLE ROW LEVEL SECURITY;
ALTER TABLE vehicle_models ENABLE ROW LEVEL SECURITY;
ALTER TABLE vehicle_submodels ENABLE ROW LEVEL SECURITY;
ALTER TABLE vehicle_engines ENABLE ROW LEVEL SECURITY;
ALTER TABLE vehicles ENABLE ROW LEVEL SECURITY;
ALTER TABLE products ENABLE ROW LEVEL SECURITY;
ALTER TABLE fitments ENABLE ROW LEVEL SECURITY;
ALTER TABLE fitment_submodels ENABLE ROW LEVEL SECURITY;
ALTER TABLE fitment_engines ENABLE ROW LEVEL SECURITY;
ALTER TABLE shops ENABLE ROW LEVEL SECURITY;
ALTER TABLE customer_garages ENABLE ROW LEVEL SECURITY;

-- RLS Policies (vehicles are public, products/fitments are shop-specific)

-- Allow public read access to vehicle data
CREATE POLICY "Public read access to vehicle_makes" ON vehicle_makes FOR SELECT USING (true);
CREATE POLICY "Public read access to vehicle_models" ON vehicle_models FOR SELECT USING (true);
CREATE POLICY "Public read access to vehicle_submodels" ON vehicle_submodels FOR SELECT USING (true);
CREATE POLICY "Public read access to vehicle_engines" ON vehicle_engines FOR SELECT USING (true);
CREATE POLICY "Public read access to vehicles" ON vehicles FOR SELECT USING (true);

-- Service role can do everything
CREATE POLICY "Service role full access to all tables" ON vehicle_makes FOR ALL USING (auth.jwt()->>'role' = 'service_role');
CREATE POLICY "Service role full access to vehicle_models" ON vehicle_models FOR ALL USING (auth.jwt()->>'role' = 'service_role');
CREATE POLICY "Service role full access to vehicle_submodels" ON vehicle_submodels FOR ALL USING (auth.jwt()->>'role' = 'service_role');
CREATE POLICY "Service role full access to vehicle_engines" ON vehicle_engines FOR ALL USING (auth.jwt()->>'role' = 'service_role');
CREATE POLICY "Service role full access to vehicles" ON vehicles FOR ALL USING (auth.jwt()->>'role' = 'service_role');
CREATE POLICY "Service role full access to products" ON products FOR ALL USING (auth.jwt()->>'role' = 'service_role');
CREATE POLICY "Service role full access to fitments" ON fitments FOR ALL USING (auth.jwt()->>'role' = 'service_role');
CREATE POLICY "Service role full access to shops" ON shops FOR ALL USING (auth.jwt()->>'role' = 'service_role');

-- Shops can only access their own data
CREATE POLICY "Shops access own products" ON products
    FOR ALL USING (shop_id = (current_setting('app.current_shop_id', true))::uuid);

CREATE POLICY "Shops access own fitments" ON fitments
    FOR ALL USING (
        product_id IN (
            SELECT id FROM products
            WHERE shop_id = (current_setting('app.current_shop_id', true))::uuid
        )
    );

CREATE POLICY "Shops access own customer garages" ON customer_garages
    FOR ALL USING (shop_id = (current_setting('app.current_shop_id', true))::uuid);

-- Function to update updated_at timestamp
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Triggers for updated_at
CREATE TRIGGER update_vehicle_makes_updated_at BEFORE UPDATE ON vehicle_makes
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_vehicle_models_updated_at BEFORE UPDATE ON vehicle_models
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_vehicle_submodels_updated_at BEFORE UPDATE ON vehicle_submodels
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_vehicle_engines_updated_at BEFORE UPDATE ON vehicle_engines
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_vehicles_updated_at BEFORE UPDATE ON vehicles
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_products_updated_at BEFORE UPDATE ON products
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_fitments_updated_at BEFORE UPDATE ON fitments
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_shops_updated_at BEFORE UPDATE ON shops
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_customer_garages_updated_at BEFORE UPDATE ON customer_garages
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
```

Run this in Supabase SQL Editor.

### Step 4: Update Backend Dependencies

Update `backend/package.json`:

```json
{
  "dependencies": {
    "@supabase/supabase-js": "^2.39.0",
    "express": "^4.18.0",
    "cors": "^2.8.5",
    "dotenv": "^16.4.0",
    "zod": "^3.22.0"
  }
}
```

Remove: `pg` package

### Step 5: Create Supabase Client

**File**: `backend/src/db/supabase.ts`

```typescript
import { createClient } from '@supabase/supabase-js';
import dotenv from 'dotenv';

dotenv.config();

if (!process.env.SUPABASE_URL || !process.env.SUPABASE_SERVICE_KEY) {
  throw new Error('Missing Supabase environment variables');
}

// Service role client for backend operations (bypasses RLS)
export const supabase = createClient(
  process.env.SUPABASE_URL,
  process.env.SUPABASE_SERVICE_KEY,
  {
    auth: {
      autoRefreshToken: false,
      persistSession: false
    }
  }
);

// Anon client for public operations (respects RLS)
export const supabaseAnon = createClient(
  process.env.SUPABASE_URL,
  process.env.SUPABASE_ANON_KEY!
);

// Helper to set shop context for RLS
export async function withShopContext<T>(
  shopId: string,
  operation: () => Promise<T>
): Promise<T> {
  await supabase.rpc('set_config', {
    setting: 'app.current_shop_id',
    value: shopId
  });

  const result = await operation();

  return result;
}
```

### Step 6: Update Route Files

Example: Update `backend/src/routes/vehicles.ts`:

**Before** (PostgreSQL):
```typescript
import { query } from '../db/connection.js';

const result = await query(
  'SELECT DISTINCT year FROM vehicles ORDER BY year DESC'
);
```

**After** (Supabase):
```typescript
import { supabaseAnon } from '../db/supabase.js';

const { data, error } = await supabaseAnon
  .from('vehicles')
  .select('year')
  .order('year', { ascending: false });

if (error) throw error;
```

### Step 7: Update Type Definitions

Update `packages/shared/src/types/index.ts`:

```typescript
// Change id types from string to UUID
export interface Vehicle {
  id: string; // UUID
  year: number;
  make: string;
  model: string;
  submodel?: string;
  engine?: string;
}

// Add shop_id to multi-tenant tables
export interface Product {
  id: string; // UUID
  shop_id: string; // UUID
  shopify_product_id: string;
  title: string;
  sku: string;
  is_universal: boolean;
}
```

### Step 8: Implement Shopify Shop Management

**File**: `backend/src/services/shopify-auth.ts`

```typescript
import { supabase } from '../db/supabase.js';

export async function createOrUpdateShop(shopData: {
  shopifyDomain: string;
  shopifyShopId: string;
  accessToken: string;
  scopes: string;
}) {
  const { data, error } = await supabase
    .from('shops')
    .upsert({
      shopify_domain: shopData.shopifyDomain,
      shopify_shop_id: shopData.shopifyShopId,
      access_token: shopData.accessToken,
      scopes: shopData.scopes,
      is_active: true
    }, {
      onConflict: 'shopify_domain'
    })
    .select()
    .single();

  if (error) throw error;
  return data;
}

export async function getShopByDomain(domain: string) {
  const { data, error } = await supabase
    .from('shops')
    .select('*')
    .eq('shopify_domain', domain)
    .single();

  if (error) throw error;
  return data;
}
```

---

## Testing the Migration

### 1. Test Vehicle Queries

```typescript
// Test read operations
const { data: years } = await supabaseAnon
  .from('vehicles')
  .select('year')
  .order('year', { ascending: false });

console.log('Years:', years);
```

### 2. Test Shop-Scoped Queries

```typescript
// Test RLS with shop context
const shopId = 'shop-uuid-here';

const { data: products } = await supabase
  .from('products')
  .select('*')
  .eq('shop_id', shopId);

console.log('Shop products:', products);
```

### 3. Test Fitment Matching

```typescript
const { data: fitments } = await supabase
  .from('fitments')
  .select(`
    *,
    product:products(*),
    make:vehicle_makes(*),
    model:vehicle_models(*)
  `)
  .eq('product_id', productId);
```

---

## Realtime Features (Optional)

Enable realtime subscriptions for live updates:

```typescript
// Subscribe to product changes
const channel = supabase
  .channel('products-changes')
  .on(
    'postgres_changes',
    {
      event: '*',
      schema: 'public',
      table: 'products',
      filter: `shop_id=eq.${shopId}`
    },
    (payload) => {
      console.log('Product changed:', payload);
    }
  )
  .subscribe();
```

---

## Migration Checklist

- [ ] Create Supabase project
- [ ] Run SQL schema in Supabase
- [ ] Update environment variables
- [ ] Install @supabase/supabase-js
- [ ] Replace pg queries with Supabase queries
- [ ] Update all route files
- [ ] Implement shop management
- [ ] Test RLS policies
- [ ] Test all CRUD operations
- [ ] Update frontend to use Supabase (if needed)
- [ ] Set up Supabase Edge Functions (if needed)
- [ ] Configure backup strategy
- [ ] Update documentation

---

## Benefits After Migration

1. **Multi-tenant by default**: Each shop has isolated data
2. **Built-in auth**: Customer garage with real user accounts
3. **Realtime updates**: Live product and fitment updates
4. **Storage**: Upload product images, CSV imports
5. **Edge Functions**: Serverless API endpoints
6. **Dashboard**: Built-in database management UI
7. **Automatic backups**: Data protection included

---

*Last Updated*: 2025-12-31
