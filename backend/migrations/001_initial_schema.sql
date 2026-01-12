-- EvolveShopify Initial Database Schema
-- Created: 2025-12-31
-- Database: Supabase PostgreSQL 17.6
-- Project: xcvguisnpdwpsewikkve (ap-south-1)

-- ============================================================
-- 1. VEHICLE DATA TABLES
-- ============================================================

-- Vehicle Makes (Ford, Chevrolet, Toyota, etc.)
CREATE TABLE IF NOT EXISTS vehicle_makes (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name VARCHAR(100) NOT NULL UNIQUE,
    slug VARCHAR(100) NOT NULL UNIQUE,
    logo_url TEXT,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Vehicle Models (Mustang, Camaro, Corolla, etc.)
CREATE TABLE IF NOT EXISTS vehicle_models (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    make_id UUID NOT NULL REFERENCES vehicle_makes(id) ON DELETE CASCADE,
    name VARCHAR(100) NOT NULL,
    slug VARCHAR(100) NOT NULL,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW(),
    UNIQUE(make_id, slug)
);

-- Vehicle Submodels (GT, SS, Premium, etc.)
CREATE TABLE IF NOT EXISTS vehicle_submodels (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    model_id UUID NOT NULL REFERENCES vehicle_models(id) ON DELETE CASCADE,
    name VARCHAR(100) NOT NULL,
    slug VARCHAR(100) NOT NULL,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW(),
    UNIQUE(model_id, slug)
);

-- Complete Vehicle Records (Year + Make + Model + Submodel + Engine)
CREATE TABLE IF NOT EXISTS vehicles (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    year INTEGER NOT NULL CHECK (year >= 1900 AND year <= 2030),
    make_id UUID NOT NULL REFERENCES vehicle_makes(id) ON DELETE CASCADE,
    model_id UUID NOT NULL REFERENCES vehicle_models(id) ON DELETE CASCADE,
    submodel_id UUID REFERENCES vehicle_submodels(id) ON DELETE SET NULL,
    engine VARCHAR(100),
    body_style VARCHAR(50),
    drivetrain VARCHAR(50),
    transmission VARCHAR(100),
    notes TEXT,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW(),
    UNIQUE(year, make_id, model_id, submodel_id, engine)
);

-- ============================================================
-- 2. PRODUCT TABLES
-- ============================================================

-- Products (synced from Shopify)
CREATE TABLE IF NOT EXISTS products (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    shopify_product_id BIGINT NOT NULL UNIQUE,
    shopify_variant_id BIGINT,
    title VARCHAR(255) NOT NULL,
    sku VARCHAR(100),
    handle VARCHAR(255),
    vendor VARCHAR(100),
    product_type VARCHAR(100),
    price_cents INTEGER,
    is_universal BOOLEAN DEFAULT FALSE,
    has_fitment BOOLEAN DEFAULT FALSE,
    image_url TEXT,
    description TEXT,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- ============================================================
-- 3. FITMENT TABLES
-- ============================================================

-- Fitments (Product to Vehicle Compatibility)
CREATE TABLE IF NOT EXISTS fitments (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    product_id UUID NOT NULL REFERENCES products(id) ON DELETE CASCADE,
    year_start INTEGER NOT NULL CHECK (year_start >= 1900 AND year_start <= 2030),
    year_end INTEGER NOT NULL CHECK (year_end >= 1900 AND year_end <= 2030),
    make_id UUID NOT NULL REFERENCES vehicle_makes(id) ON DELETE CASCADE,
    model_id UUID NOT NULL REFERENCES vehicle_models(id) ON DELETE CASCADE,
    submodel_id UUID REFERENCES vehicle_submodels(id) ON DELETE SET NULL,
    engine VARCHAR(100),
    notes TEXT,
    is_verified BOOLEAN DEFAULT FALSE,
    verified_by VARCHAR(100),
    verified_at TIMESTAMPTZ,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW(),
    CHECK (year_end >= year_start)
);

-- ============================================================
-- 4. CUSTOMER GARAGE TABLES
-- ============================================================

-- Customer Garages (Saved Vehicles per Customer)
CREATE TABLE IF NOT EXISTS customer_garages (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    shopify_customer_id BIGINT NOT NULL,
    vehicle_id UUID NOT NULL REFERENCES vehicles(id) ON DELETE CASCADE,
    nickname VARCHAR(100),
    is_primary BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- ============================================================
-- 5. INDEXES FOR PERFORMANCE
-- ============================================================

-- Vehicle indexes
CREATE INDEX IF NOT EXISTS idx_vehicles_year ON vehicles(year);
CREATE INDEX IF NOT EXISTS idx_vehicles_make_id ON vehicles(make_id);
CREATE INDEX IF NOT EXISTS idx_vehicles_model_id ON vehicles(model_id);
CREATE INDEX IF NOT EXISTS idx_vehicles_submodel_id ON vehicles(submodel_id);
CREATE INDEX IF NOT EXISTS idx_vehicles_year_make ON vehicles(year, make_id);
CREATE INDEX IF NOT EXISTS idx_vehicles_year_make_model ON vehicles(year, make_id, model_id);

-- Vehicle relationship indexes
CREATE INDEX IF NOT EXISTS idx_vehicle_models_make_id ON vehicle_models(make_id);
CREATE INDEX IF NOT EXISTS idx_vehicle_submodels_model_id ON vehicle_submodels(model_id);

-- Product indexes
CREATE INDEX IF NOT EXISTS idx_products_shopify_id ON products(shopify_product_id);
CREATE INDEX IF NOT EXISTS idx_products_sku ON products(sku);
CREATE INDEX IF NOT EXISTS idx_products_is_universal ON products(is_universal);
CREATE INDEX IF NOT EXISTS idx_products_has_fitment ON products(has_fitment);

-- Fitment indexes (critical for performance)
CREATE INDEX IF NOT EXISTS idx_fitments_product_id ON fitments(product_id);
CREATE INDEX IF NOT EXISTS idx_fitments_make_id ON fitments(make_id);
CREATE INDEX IF NOT EXISTS idx_fitments_model_id ON fitments(model_id);
CREATE INDEX IF NOT EXISTS idx_fitments_year_range ON fitments(year_start, year_end);
CREATE INDEX IF NOT EXISTS idx_fitments_make_model_year ON fitments(make_id, model_id, year_start, year_end);

-- Customer garage indexes
CREATE INDEX IF NOT EXISTS idx_customer_garages_customer_id ON customer_garages(shopify_customer_id);
CREATE INDEX IF NOT EXISTS idx_customer_garages_vehicle_id ON customer_garages(vehicle_id);
CREATE INDEX IF NOT EXISTS idx_customer_garages_is_primary ON customer_garages(shopify_customer_id, is_primary) WHERE is_primary = TRUE;

-- ============================================================
-- 6. VIEWS FOR COMMON QUERIES
-- ============================================================

-- Vehicle Details View (joined with make/model names)
CREATE OR REPLACE VIEW vehicle_details AS
SELECT
    v.id,
    v.year,
    vm.id AS make_id,
    vm.name AS make,
    vm.slug AS make_slug,
    vmo.id AS model_id,
    vmo.name AS model,
    vmo.slug AS model_slug,
    vs.id AS submodel_id,
    vs.name AS submodel,
    vs.slug AS submodel_slug,
    v.engine,
    v.body_style,
    v.drivetrain,
    v.transmission,
    v.notes,
    v.created_at,
    v.updated_at
FROM vehicles v
JOIN vehicle_makes vm ON v.make_id = vm.id
JOIN vehicle_models vmo ON v.model_id = vmo.id
LEFT JOIN vehicle_submodels vs ON v.submodel_id = vs.id;

-- Fitment Details View (joined with product and vehicle info)
CREATE OR REPLACE VIEW fitment_details AS
SELECT
    f.id,
    f.product_id,
    p.title AS product_title,
    p.sku AS product_sku,
    f.year_start,
    f.year_end,
    vm.id AS make_id,
    vm.name AS make,
    vmo.id AS model_id,
    vmo.name AS model,
    vs.id AS submodel_id,
    vs.name AS submodel,
    f.engine,
    f.notes,
    f.is_verified,
    f.verified_by,
    f.verified_at,
    f.created_at,
    f.updated_at
FROM fitments f
JOIN products p ON f.product_id = p.id
JOIN vehicle_makes vm ON f.make_id = vm.id
JOIN vehicle_models vmo ON f.model_id = vmo.id
LEFT JOIN vehicle_submodels vs ON f.submodel_id = vs.id;

-- ============================================================
-- 7. FUNCTIONS
-- ============================================================

-- Function to update updated_at timestamp
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Apply update_updated_at trigger to all tables
CREATE TRIGGER update_vehicle_makes_updated_at BEFORE UPDATE ON vehicle_makes
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_vehicle_models_updated_at BEFORE UPDATE ON vehicle_models
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_vehicle_submodels_updated_at BEFORE UPDATE ON vehicle_submodels
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_vehicles_updated_at BEFORE UPDATE ON vehicles
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_products_updated_at BEFORE UPDATE ON products
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_fitments_updated_at BEFORE UPDATE ON fitments
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_customer_garages_updated_at BEFORE UPDATE ON customer_garages
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- Function to check if product fits vehicle
CREATE OR REPLACE FUNCTION check_product_fits_vehicle(
    p_product_id UUID,
    p_vehicle_id UUID
)
RETURNS TABLE(fits BOOLEAN, reason TEXT) AS $$
DECLARE
    v_product products%ROWTYPE;
    v_vehicle vehicle_details%ROWTYPE;
    v_fitment_count INTEGER;
BEGIN
    -- Get product details
    SELECT * INTO v_product FROM products WHERE id = p_product_id;

    IF NOT FOUND THEN
        RETURN QUERY SELECT FALSE, 'Product not found';
        RETURN;
    END IF;

    -- Universal products fit everything
    IF v_product.is_universal THEN
        RETURN QUERY SELECT TRUE, 'Universal fitment';
        RETURN;
    END IF;

    -- Get vehicle details
    SELECT * INTO v_vehicle FROM vehicle_details WHERE id = p_vehicle_id;

    IF NOT FOUND THEN
        RETURN QUERY SELECT FALSE, 'Vehicle not found';
        RETURN;
    END IF;

    -- Check for matching fitment
    SELECT COUNT(*) INTO v_fitment_count
    FROM fitments f
    WHERE f.product_id = p_product_id
        AND f.make_id = v_vehicle.make_id
        AND f.model_id = v_vehicle.model_id
        AND v_vehicle.year >= f.year_start
        AND v_vehicle.year <= f.year_end
        AND (f.submodel_id IS NULL OR f.submodel_id = v_vehicle.submodel_id)
        AND (f.engine IS NULL OR f.engine = v_vehicle.engine);

    IF v_fitment_count > 0 THEN
        RETURN QUERY SELECT TRUE, 'Confirmed fitment';
    ELSE
        RETURN QUERY SELECT FALSE, 'No matching fitment found';
    END IF;
END;
$$ LANGUAGE plpgsql;

-- ============================================================
-- 8. ROW LEVEL SECURITY (RLS)
-- ============================================================

-- Enable RLS on all tables
ALTER TABLE vehicle_makes ENABLE ROW LEVEL SECURITY;
ALTER TABLE vehicle_models ENABLE ROW LEVEL SECURITY;
ALTER TABLE vehicle_submodels ENABLE ROW LEVEL SECURITY;
ALTER TABLE vehicles ENABLE ROW LEVEL SECURITY;
ALTER TABLE products ENABLE ROW LEVEL SECURITY;
ALTER TABLE fitments ENABLE ROW LEVEL SECURITY;
ALTER TABLE customer_garages ENABLE ROW LEVEL SECURITY;

-- Public read access for vehicle data (anyone can browse vehicles)
CREATE POLICY "Public read access for vehicle_makes"
    ON vehicle_makes FOR SELECT
    USING (true);

CREATE POLICY "Public read access for vehicle_models"
    ON vehicle_models FOR SELECT
    USING (true);

CREATE POLICY "Public read access for vehicle_submodels"
    ON vehicle_submodels FOR SELECT
    USING (true);

CREATE POLICY "Public read access for vehicles"
    ON vehicles FOR SELECT
    USING (true);

-- Public read access for products (anyone can view products)
CREATE POLICY "Public read access for products"
    ON products FOR SELECT
    USING (true);

-- Public read access for fitments (anyone can check fitment)
CREATE POLICY "Public read access for fitments"
    ON fitments FOR SELECT
    USING (true);

-- Admin write access for vehicle data (only authenticated service role)
CREATE POLICY "Service role can manage vehicle_makes"
    ON vehicle_makes FOR ALL
    USING (auth.role() = 'service_role');

CREATE POLICY "Service role can manage vehicle_models"
    ON vehicle_models FOR ALL
    USING (auth.role() = 'service_role');

CREATE POLICY "Service role can manage vehicle_submodels"
    ON vehicle_submodels FOR ALL
    USING (auth.role() = 'service_role');

CREATE POLICY "Service role can manage vehicles"
    ON vehicles FOR ALL
    USING (auth.role() = 'service_role');

-- Admin write access for products (only service role)
CREATE POLICY "Service role can manage products"
    ON products FOR ALL
    USING (auth.role() = 'service_role');

-- Admin write access for fitments (only service role)
CREATE POLICY "Service role can manage fitments"
    ON fitments FOR ALL
    USING (auth.role() = 'service_role');

-- Customer garage policies (customers can only see/edit their own)
CREATE POLICY "Customers can view their own garage"
    ON customer_garages FOR SELECT
    USING (
        auth.uid()::text = shopify_customer_id::text
        OR auth.role() = 'service_role'
    );

CREATE POLICY "Customers can insert into their own garage"
    ON customer_garages FOR INSERT
    WITH CHECK (
        auth.uid()::text = shopify_customer_id::text
        OR auth.role() = 'service_role'
    );

CREATE POLICY "Customers can update their own garage"
    ON customer_garages FOR UPDATE
    USING (
        auth.uid()::text = shopify_customer_id::text
        OR auth.role() = 'service_role'
    );

CREATE POLICY "Customers can delete from their own garage"
    ON customer_garages FOR DELETE
    USING (
        auth.uid()::text = shopify_customer_id::text
        OR auth.role() = 'service_role'
    );

-- ============================================================
-- 9. SAMPLE DATA (FOR TESTING)
-- ============================================================

-- Insert sample makes
INSERT INTO vehicle_makes (name, slug) VALUES
    ('Ford', 'ford'),
    ('Chevrolet', 'chevrolet'),
    ('Toyota', 'toyota'),
    ('Honda', 'honda'),
    ('Nissan', 'nissan'),
    ('BMW', 'bmw'),
    ('Mercedes-Benz', 'mercedes-benz'),
    ('Audi', 'audi'),
    ('Volkswagen', 'volkswagen'),
    ('Subaru', 'subaru')
ON CONFLICT (slug) DO NOTHING;

-- Insert sample models for Ford
INSERT INTO vehicle_models (make_id, name, slug)
SELECT id, 'Mustang', 'mustang' FROM vehicle_makes WHERE slug = 'ford'
ON CONFLICT (make_id, slug) DO NOTHING;

INSERT INTO vehicle_models (make_id, name, slug)
SELECT id, 'F-150', 'f-150' FROM vehicle_makes WHERE slug = 'ford'
ON CONFLICT (make_id, slug) DO NOTHING;

INSERT INTO vehicle_models (make_id, name, slug)
SELECT id, 'Explorer', 'explorer' FROM vehicle_makes WHERE slug = 'ford'
ON CONFLICT (make_id, slug) DO NOTHING;

-- Insert sample models for Chevrolet
INSERT INTO vehicle_models (make_id, name, slug)
SELECT id, 'Camaro', 'camaro' FROM vehicle_makes WHERE slug = 'chevrolet'
ON CONFLICT (make_id, slug) DO NOTHING;

INSERT INTO vehicle_models (make_id, name, slug)
SELECT id, 'Silverado', 'silverado' FROM vehicle_makes WHERE slug = 'chevrolet'
ON CONFLICT (make_id, slug) DO NOTHING;

INSERT INTO vehicle_models (make_id, name, slug)
SELECT id, 'Corvette', 'corvette' FROM vehicle_makes WHERE slug = 'chevrolet'
ON CONFLICT (make_id, slug) DO NOTHING;

-- Insert sample submodels for Mustang
INSERT INTO vehicle_submodels (model_id, name, slug)
SELECT id, 'GT', 'gt' FROM vehicle_models WHERE slug = 'mustang'
ON CONFLICT (model_id, slug) DO NOTHING;

INSERT INTO vehicle_submodels (model_id, name, slug)
SELECT id, 'EcoBoost', 'ecoboost' FROM vehicle_models WHERE slug = 'mustang'
ON CONFLICT (model_id, slug) DO NOTHING;

INSERT INTO vehicle_submodels (model_id, name, slug)
SELECT id, 'Shelby GT500', 'shelby-gt500' FROM vehicle_models WHERE slug = 'mustang'
ON CONFLICT (model_id, slug) DO NOTHING;

-- Insert sample submodels for Camaro
INSERT INTO vehicle_submodels (model_id, name, slug)
SELECT id, 'SS', 'ss' FROM vehicle_models WHERE slug = 'camaro'
ON CONFLICT (model_id, slug) DO NOTHING;

INSERT INTO vehicle_submodels (model_id, name, slug)
SELECT id, 'ZL1', 'zl1' FROM vehicle_models WHERE slug = 'camaro'
ON CONFLICT (model_id, slug) DO NOTHING;

INSERT INTO vehicle_submodels (model_id, name, slug)
SELECT id, 'LT', 'lt' FROM vehicle_models WHERE slug = 'camaro'
ON CONFLICT (model_id, slug) DO NOTHING;

-- Insert sample vehicles (2015-2025 Mustang GT and Camaro SS)
INSERT INTO vehicles (year, make_id, model_id, submodel_id, engine)
SELECT
    year,
    vm.id,
    vmo.id,
    vs.id,
    CASE
        WHEN vs.slug = 'gt' THEN '5.0L V8'
        WHEN vs.slug = 'ecoboost' THEN '2.3L I4 Turbo'
        WHEN vs.slug = 'shelby-gt500' THEN '5.2L Supercharged V8'
    END
FROM generate_series(2015, 2025) AS year
CROSS JOIN vehicle_makes vm
CROSS JOIN vehicle_models vmo
CROSS JOIN vehicle_submodels vs
WHERE vm.slug = 'ford'
    AND vmo.slug = 'mustang'
    AND vs.slug IN ('gt', 'ecoboost', 'shelby-gt500')
ON CONFLICT (year, make_id, model_id, submodel_id, engine) DO NOTHING;

INSERT INTO vehicles (year, make_id, model_id, submodel_id, engine)
SELECT
    year,
    vm.id,
    vmo.id,
    vs.id,
    CASE
        WHEN vs.slug = 'ss' THEN '6.2L V8'
        WHEN vs.slug = 'zl1' THEN '6.2L Supercharged V8'
        WHEN vs.slug = 'lt' THEN '3.6L V6'
    END
FROM generate_series(2016, 2024) AS year
CROSS JOIN vehicle_makes vm
CROSS JOIN vehicle_models vmo
CROSS JOIN vehicle_submodels vs
WHERE vm.slug = 'chevrolet'
    AND vmo.slug = 'camaro'
    AND vs.slug IN ('ss', 'zl1', 'lt')
ON CONFLICT (year, make_id, model_id, submodel_id, engine) DO NOTHING;

-- ============================================================
-- SCHEMA COMPLETE
-- ============================================================

-- Grant necessary permissions
GRANT USAGE ON SCHEMA public TO anon, authenticated;
GRANT SELECT ON ALL TABLES IN SCHEMA public TO anon, authenticated;
GRANT SELECT ON vehicle_details TO anon, authenticated;
GRANT SELECT ON fitment_details TO anon, authenticated;

-- Success message
DO $$
BEGIN
    RAISE NOTICE 'EvolveShopify database schema created successfully!';
    RAISE NOTICE 'Tables created: vehicle_makes, vehicle_models, vehicle_submodels, vehicles, products, fitments, customer_garages';
    RAISE NOTICE 'Sample data inserted: 10 makes, 6+ models, 6+ submodels, 50+ vehicles';
    RAISE NOTICE 'Run SELECT * FROM vehicle_details to view sample vehicles';
END $$;
