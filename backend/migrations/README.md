# Database Migrations Guide

## How to Run the Initial Schema Migration

### Option 1: Supabase Dashboard (Recommended for First Time)

1. **Open Supabase SQL Editor**
   - Go to: https://supabase.com/dashboard/project/xcvguisnpdwpsewikkve
   - Click "SQL Editor" in the left sidebar
   - Click "New Query"

2. **Copy and Paste Migration SQL**
   - Open `001_initial_schema.sql` in this directory
   - Copy the entire file contents (Ctrl+A, Ctrl+C)
   - Paste into the SQL Editor

3. **Run the Migration**
   - Click the green "Run" button (or press Ctrl+Enter)
   - Wait for completion (~10-15 seconds)
   - You should see a success message: "EvolveShopify database schema created successfully!"

4. **Verify Tables Were Created**
   - Click "Table Editor" in the left sidebar
   - You should see all tables:
     - vehicle_makes
     - vehicle_models
     - vehicle_submodels
     - vehicles
     - products
     - fitments
     - customer_garages

5. **View Sample Data**
   - Go back to SQL Editor
   - Run this query to see sample vehicles:
   ```sql
   SELECT * FROM vehicle_details LIMIT 20;
   ```
   - You should see 20+ sample vehicles (2015-2025 Mustangs and Camaros)

### Option 2: Supabase CLI (Advanced)

```bash
# Install Supabase CLI if you haven't
npm install -g supabase

# Login to Supabase
supabase login

# Link your project
supabase link --project-ref xcvguisnpdwpsewikkve

# Run migration
supabase db push

# Or run SQL directly
supabase db execute -f migrations/001_initial_schema.sql
```

### Option 3: Node.js Script

```bash
# From the backend directory
cd backend
node -e "
const fs = require('fs');
const { createClient } = require('@supabase/supabase-js');

const supabase = createClient(
  process.env.SUPABASE_URL,
  process.env.SUPABASE_ANON_KEY
);

const sql = fs.readFileSync('./migrations/001_initial_schema.sql', 'utf8');
supabase.rpc('exec_sql', { sql }).then(console.log).catch(console.error);
"
```

---

## What This Migration Creates

### Tables (7 total)

1. **vehicle_makes** - Car manufacturers (Ford, Chevrolet, etc.)
2. **vehicle_models** - Car models (Mustang, Camaro, etc.)
3. **vehicle_submodels** - Trims/variants (GT, SS, etc.)
4. **vehicles** - Complete vehicle records (Year + Make + Model + Submodel + Engine)
5. **products** - Shopify products synced to your database
6. **fitments** - Product-to-vehicle compatibility mappings
7. **customer_garages** - Customer saved vehicles

### Views (2 total)

1. **vehicle_details** - Joined view with all vehicle information
2. **fitment_details** - Joined view with all fitment information

### Functions (2 total)

1. **update_updated_at_column()** - Automatically updates `updated_at` timestamps
2. **check_product_fits_vehicle()** - Checks if a product fits a vehicle

### Indexes (20+ total)

All critical columns are indexed for fast queries:
- Vehicle lookups by year, make, model
- Product lookups by Shopify ID, SKU
- Fitment lookups by product, make, model, year range
- Customer garage lookups by customer ID

### Row Level Security (RLS)

**Public Read Access**:
- All vehicle data (makes, models, vehicles)
- All products
- All fitments

**Restricted Write Access**:
- Only `service_role` can create/update vehicles, products, fitments
- Customers can only manage their own garage entries

**Customer Garage Access**:
- Customers can only see/edit their own saved vehicles
- Admins (service_role) can see all garages

### Sample Data Included

The migration includes sample data for testing:
- **10 vehicle makes** (Ford, Chevrolet, Toyota, Honda, etc.)
- **6+ models** (Mustang, F-150, Camaro, Silverado, Corvette, etc.)
- **6+ submodels** (GT, EcoBoost, SS, ZL1, etc.)
- **50+ complete vehicles** (2015-2025 Mustangs and Camaros with engines)

---

## Verification Queries

### Check Tables Were Created

```sql
SELECT table_name
FROM information_schema.tables
WHERE table_schema = 'public'
  AND table_name IN (
    'vehicle_makes',
    'vehicle_models',
    'vehicle_submodels',
    'vehicles',
    'products',
    'fitments',
    'customer_garages'
  )
ORDER BY table_name;
```

**Expected Result**: 7 rows

### Check Sample Vehicle Data

```sql
SELECT
    year,
    make,
    model,
    submodel,
    engine,
    COUNT(*) OVER() as total_vehicles
FROM vehicle_details
ORDER BY year DESC, make, model, submodel
LIMIT 10;
```

**Expected Result**: 10 vehicles with a `total_vehicles` count of 50+

### Check Indexes Were Created

```sql
SELECT
    tablename,
    indexname,
    indexdef
FROM pg_indexes
WHERE schemaname = 'public'
  AND tablename LIKE 'vehicle%' OR tablename IN ('products', 'fitments', 'customer_garages')
ORDER BY tablename, indexname;
```

**Expected Result**: 20+ indexes

### Check RLS Policies

```sql
SELECT
    schemaname,
    tablename,
    policyname,
    permissive,
    roles,
    cmd
FROM pg_policies
WHERE schemaname = 'public'
ORDER BY tablename, policyname;
```

**Expected Result**: 14+ policies

### Test Fitment Check Function

```sql
-- Get a sample vehicle and product (after you add products)
SELECT * FROM check_product_fits_vehicle(
    (SELECT id FROM products LIMIT 1),
    (SELECT id FROM vehicles LIMIT 1)
);
```

---

## Next Steps After Migration

### 1. Test Database Connection from Backend

```bash
cd backend
npm install @supabase/supabase-js
node -e "
const { createClient } = require('@supabase/supabase-js');
const supabase = createClient(
  process.env.SUPABASE_URL,
  process.env.SUPABASE_ANON_KEY
);

supabase.from('vehicle_makes').select('*').limit(5).then(console.log);
"
```

**Expected**: Array of 5 vehicle makes (Ford, Chevrolet, etc.)

### 2. Test API Endpoints

```bash
# Start backend server
cd backend
npm run dev

# In another terminal, test endpoints
curl http://localhost:3000/api/v1/vehicles/years
# Expected: [2015, 2016, 2017, ..., 2025]

curl http://localhost:3000/api/v1/vehicles/makes?year=2020
# Expected: Array with Ford, Chevrolet
```

### 3. Add Your Own Products

```sql
-- Add a sample performance exhaust product
INSERT INTO products (
    shopify_product_id,
    title,
    sku,
    is_universal,
    has_fitment,
    price_cents
) VALUES (
    1234567890,
    'Performance Exhaust System',
    'EXH-001',
    FALSE,
    TRUE,
    49999
);

-- Add fitment for 2015-2023 Mustang GT
INSERT INTO fitments (
    product_id,
    year_start,
    year_end,
    make_id,
    model_id,
    submodel_id
)
SELECT
    p.id,
    2015,
    2023,
    vm.id,
    vmo.id,
    vs.id
FROM products p
CROSS JOIN vehicle_makes vm
CROSS JOIN vehicle_models vmo
CROSS JOIN vehicle_submodels vs
WHERE p.sku = 'EXH-001'
    AND vm.slug = 'ford'
    AND vmo.slug = 'mustang'
    AND vs.slug = 'gt';
```

### 4. Test Fitment Checking

```sql
-- Check if exhaust fits a 2020 Mustang GT
SELECT * FROM check_product_fits_vehicle(
    (SELECT id FROM products WHERE sku = 'EXH-001'),
    (SELECT id FROM vehicles WHERE year = 2020 AND make = 'Ford' AND model = 'Mustang' AND submodel = 'GT' LIMIT 1)
);
```

**Expected**: `fits = true, reason = 'Confirmed fitment'`

---

## Rollback (If Needed)

If you need to completely remove all tables and start over:

```sql
-- WARNING: This deletes ALL data!
DROP TABLE IF EXISTS customer_garages CASCADE;
DROP TABLE IF EXISTS fitments CASCADE;
DROP TABLE IF EXISTS products CASCADE;
DROP TABLE IF EXISTS vehicles CASCADE;
DROP TABLE IF EXISTS vehicle_submodels CASCADE;
DROP TABLE IF EXISTS vehicle_models CASCADE;
DROP TABLE IF EXISTS vehicle_makes CASCADE;
DROP VIEW IF EXISTS vehicle_details CASCADE;
DROP VIEW IF EXISTS fitment_details CASCADE;
DROP FUNCTION IF EXISTS update_updated_at_column() CASCADE;
DROP FUNCTION IF EXISTS check_product_fits_vehicle(UUID, UUID) CASCADE;
```

Then re-run the migration from `001_initial_schema.sql`.

---

## Troubleshooting

### Error: "permission denied for schema public"

**Solution**: Make sure you're connected as the database owner or have sufficient privileges. Try running in the Supabase SQL Editor which has full access.

### Error: "relation already exists"

**Solution**: Tables already exist. Either:
1. Drop existing tables (see Rollback section)
2. Skip the CREATE TABLE statements and just run the sample data inserts

### Error: "column does not exist"

**Solution**: Check that all tables were created successfully. Run the verification query above.

### No Sample Data Appears

**Solution**: The `ON CONFLICT DO NOTHING` clauses prevent duplicate inserts. If tables existed before, sample data may not insert. Drop and recreate tables, or manually insert sample data.

---

## Performance Notes

- All critical columns are indexed for fast queries
- The `vehicle_details` and `fitment_details` views are NOT materialized (always fresh data)
- For better performance on large datasets (10,000+ vehicles), consider materializing views
- Fitment checks are optimized with composite indexes on (make_id, model_id, year_start, year_end)

---

## Security Notes

- RLS is enabled on all tables
- Public users can READ vehicle data and products (necessary for browsing)
- Only `service_role` (your backend with service key) can WRITE
- Customer garage data is isolated per customer
- Use the `SUPABASE_SERVICE_KEY` (not anon key) in your backend for write operations

---

*Last Updated*: 2025-12-31
*Schema Version*: 1.0.0
*Compatible with*: Supabase PostgreSQL 17.6
