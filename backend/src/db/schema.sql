-- EvolveShopify Database Schema

-- Vehicle Makes Table
CREATE TABLE IF NOT EXISTS vehicle_makes (
    id SERIAL PRIMARY KEY,
    name VARCHAR(100) NOT NULL UNIQUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Vehicle Models Table
CREATE TABLE IF NOT EXISTS vehicle_models (
    id SERIAL PRIMARY KEY,
    make_id INTEGER NOT NULL REFERENCES vehicle_makes(id) ON DELETE CASCADE,
    name VARCHAR(100) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    UNIQUE(make_id, name)
);

-- Vehicle Submodels Table
CREATE TABLE IF NOT EXISTS vehicle_submodels (
    id SERIAL PRIMARY KEY,
    model_id INTEGER NOT NULL REFERENCES vehicle_models(id) ON DELETE CASCADE,
    name VARCHAR(100) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    UNIQUE(model_id, name)
);

-- Vehicle Engines Table
CREATE TABLE IF NOT EXISTS vehicle_engines (
    id SERIAL PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    displacement DECIMAL(4,1),
    cylinders INTEGER,
    fuel_type VARCHAR(50),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Vehicles Table (Complete vehicle configurations)
CREATE TABLE IF NOT EXISTS vehicles (
    id SERIAL PRIMARY KEY,
    year INTEGER NOT NULL,
    make_id INTEGER NOT NULL REFERENCES vehicle_makes(id),
    model_id INTEGER NOT NULL REFERENCES vehicle_models(id),
    submodel_id INTEGER REFERENCES vehicle_submodels(id),
    engine_id INTEGER REFERENCES vehicle_engines(id),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    UNIQUE(year, make_id, model_id, submodel_id, engine_id)
);

-- Products Table
CREATE TABLE IF NOT EXISTS products (
    id SERIAL PRIMARY KEY,
    shopify_product_id VARCHAR(100) NOT NULL UNIQUE,
    shopify_variant_id VARCHAR(100),
    title VARCHAR(500) NOT NULL,
    sku VARCHAR(100),
    is_universal BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Fitments Table (Product to Vehicle Compatibility)
CREATE TABLE IF NOT EXISTS fitments (
    id SERIAL PRIMARY KEY,
    product_id INTEGER NOT NULL REFERENCES products(id) ON DELETE CASCADE,
    year_start INTEGER NOT NULL,
    year_end INTEGER NOT NULL,
    make_id INTEGER NOT NULL REFERENCES vehicle_makes(id),
    model_id INTEGER NOT NULL REFERENCES vehicle_models(id),
    notes TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Fitment Submodels (Many-to-many relationship)
CREATE TABLE IF NOT EXISTS fitment_submodels (
    fitment_id INTEGER NOT NULL REFERENCES fitments(id) ON DELETE CASCADE,
    submodel_id INTEGER NOT NULL REFERENCES vehicle_submodels(id) ON DELETE CASCADE,
    PRIMARY KEY (fitment_id, submodel_id)
);

-- Fitment Engines (Many-to-many relationship)
CREATE TABLE IF NOT EXISTS fitment_engines (
    fitment_id INTEGER NOT NULL REFERENCES fitments(id) ON DELETE CASCADE,
    engine_id INTEGER NOT NULL REFERENCES vehicle_engines(id) ON DELETE CASCADE,
    PRIMARY KEY (fitment_id, engine_id)
);

-- Customer Garages Table
CREATE TABLE IF NOT EXISTS customer_garages (
    id SERIAL PRIMARY KEY,
    shopify_customer_id VARCHAR(100) NOT NULL,
    vehicle_id INTEGER NOT NULL REFERENCES vehicles(id) ON DELETE CASCADE,
    nickname VARCHAR(100),
    is_primary BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    UNIQUE(shopify_customer_id, vehicle_id)
);

-- Indexes for performance
CREATE INDEX IF NOT EXISTS idx_vehicles_year ON vehicles(year);
CREATE INDEX IF NOT EXISTS idx_vehicles_make ON vehicles(make_id);
CREATE INDEX IF NOT EXISTS idx_vehicles_model ON vehicles(model_id);
CREATE INDEX IF NOT EXISTS idx_fitments_product ON fitments(product_id);
CREATE INDEX IF NOT EXISTS idx_fitments_years ON fitments(year_start, year_end);
CREATE INDEX IF NOT EXISTS idx_fitments_make ON fitments(make_id);
CREATE INDEX IF NOT EXISTS idx_fitments_model ON fitments(model_id);
CREATE INDEX IF NOT EXISTS idx_products_shopify ON products(shopify_product_id);
CREATE INDEX IF NOT EXISTS idx_customer_garages_customer ON customer_garages(shopify_customer_id);

-- Views for common queries
CREATE OR REPLACE VIEW vehicle_details AS
SELECT
    v.id,
    v.year,
    vm.name as make,
    vmo.name as model,
    vs.name as submodel,
    ve.name as engine,
    v.created_at,
    v.updated_at
FROM vehicles v
JOIN vehicle_makes vm ON v.make_id = vm.id
JOIN vehicle_models vmo ON v.model_id = vmo.id
LEFT JOIN vehicle_submodels vs ON v.submodel_id = vs.id
LEFT JOIN vehicle_engines ve ON v.engine_id = ve.id;

CREATE OR REPLACE VIEW fitment_details AS
SELECT
    f.id,
    f.product_id,
    p.shopify_product_id,
    p.title as product_title,
    f.year_start,
    f.year_end,
    vm.name as make,
    vmo.name as model,
    f.notes,
    f.created_at,
    f.updated_at
FROM fitments f
JOIN products p ON f.product_id = p.id
JOIN vehicle_makes vm ON f.make_id = vm.id
JOIN vehicle_models vmo ON f.model_id = vmo.id;
