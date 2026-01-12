# API Documentation

Base URL: `http://localhost:3000/api/v1`

## Vehicles

### Get Years
```
GET /vehicles/years
```

Returns all available years in the database.

**Response**:
```json
{
  "success": true,
  "data": [2024, 2023, 2022, ...]
}
```

### Get Makes
```
GET /vehicles/makes?year={year}
```

Returns all makes, optionally filtered by year.

**Query Parameters**:
- `year` (optional): Filter makes by year

**Response**:
```json
{
  "success": true,
  "data": [
    { "id": 1, "name": "Ford" },
    { "id": 2, "name": "Chevrolet" }
  ]
}
```

### Get Models
```
GET /vehicles/models?year={year}&makeId={makeId}
```

Returns all models for a make, optionally filtered by year.

**Query Parameters**:
- `makeId` (required): Make ID
- `year` (optional): Filter models by year

**Response**:
```json
{
  "success": true,
  "data": [
    { "id": 1, "name": "F-150" },
    { "id": 2, "name": "Mustang" }
  ]
}
```

### Get Submodels
```
GET /vehicles/submodels?year={year}&makeId={makeId}&modelId={modelId}
```

Returns all submodels for a model.

**Query Parameters**:
- `makeId` (required): Make ID
- `modelId` (required): Model ID
- `year` (optional): Filter by year

### Get Vehicle by ID
```
GET /vehicles/:id
```

Returns complete vehicle details.

**Response**:
```json
{
  "success": true,
  "data": {
    "id": 1,
    "year": 2020,
    "make": "Ford",
    "model": "F-150",
    "submodel": "XLT",
    "engine": "5.0L V8"
  }
}
```

### Search Vehicles
```
GET /vehicles?year={year}&makeId={makeId}&limit={limit}&offset={offset}
```

Search for vehicles with filters.

**Query Parameters**:
- `year`, `makeId`, `modelId`, `submodelId`: Filter criteria
- `limit`: Results per page (default: 100)
- `offset`: Pagination offset (default: 0)

## Fitments

### Get Product Fitments
```
GET /fitments/product/:productId
```

Returns all fitments for a specific product.

**Response**:
```json
{
  "success": true,
  "data": [
    {
      "id": 1,
      "product_id": 1,
      "year_start": 2015,
      "year_end": 2020,
      "make": "Ford",
      "model": "F-150",
      "notes": "Fits all trim levels"
    }
  ]
}
```

### Check Fitment
```
POST /fitments/check
```

Check if a vehicle fits a product.

**Request Body**:
```json
{
  "vehicleId": 1,
  "productId": 1
}
```

**Response**:
```json
{
  "success": true,
  "data": {
    "fits": true,
    "reason": "specific_fitment"
  }
}
```

### Get Products for Vehicle
```
GET /fitments/vehicle/:vehicleId/products
```

Returns all products that fit a specific vehicle.

**Query Parameters**:
- `limit`: Results per page (default: 100)
- `offset`: Pagination offset (default: 0)

### Create Fitment
```
POST /fitments
```

Create a new fitment entry.

**Request Body**:
```json
{
  "productId": 1,
  "yearStart": 2015,
  "yearEnd": 2020,
  "makeId": 1,
  "modelId": 1,
  "notes": "Optional notes"
}
```

**Response**:
```json
{
  "success": true,
  "data": {
    "id": 1,
    "product_id": 1,
    "year_start": 2015,
    "year_end": 2020,
    ...
  }
}
```

### Update Fitment
```
PUT /fitments/:id
```

Update an existing fitment.

**Request Body**: Same as create (all fields optional)

### Delete Fitment
```
DELETE /fitments/:id
```

Delete a fitment entry.

## Products

### Get Products
```
GET /products?limit={limit}&offset={offset}&search={search}
```

List all products with optional search.

**Query Parameters**:
- `search`: Search by title or SKU
- `limit`: Results per page (default: 100)
- `offset`: Pagination offset (default: 0)

### Get Product
```
GET /products/:id
```

Get product details including fitments.

**Response**:
```json
{
  "success": true,
  "data": {
    "id": 1,
    "shopify_product_id": "gid://shopify/Product/123",
    "title": "Performance Exhaust System",
    "sku": "EXH-001",
    "is_universal": false,
    "fitments": [...]
  }
}
```

### Create Product
```
POST /products
```

Create a new product reference.

**Request Body**:
```json
{
  "shopifyProductId": "gid://shopify/Product/123",
  "title": "Product Name",
  "sku": "SKU-001",
  "isUniversal": false
}
```

### Update Product
```
PUT /products/:id
```

Update product details.

## Garage

### Get Customer Garage
```
GET /garage/:customerId
```

Get all vehicles in a customer's garage.

**Response**:
```json
{
  "success": true,
  "data": [
    {
      "garage_id": 1,
      "nickname": "Daily Driver",
      "is_primary": true,
      "id": 1,
      "year": 2020,
      "make": "Ford",
      "model": "F-150"
    }
  ]
}
```

### Add Vehicle to Garage
```
POST /garage/:customerId/vehicles
```

Add a vehicle to customer's garage.

**Request Body**:
```json
{
  "vehicleId": 1,
  "nickname": "Daily Driver",
  "isPrimary": true
}
```

### Update Garage Vehicle
```
PUT /garage/:customerId/vehicles/:garageId
```

Update a garage entry.

### Remove Vehicle from Garage
```
DELETE /garage/:customerId/vehicles/:garageId
```

Remove a vehicle from garage.

## Error Responses

All endpoints return consistent error responses:

```json
{
  "success": false,
  "error": "Error message describing what went wrong"
}
```

**Common Status Codes**:
- `200` - Success
- `201` - Created
- `400` - Bad Request
- `404` - Not Found
- `500` - Internal Server Error
