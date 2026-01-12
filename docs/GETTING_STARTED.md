# Getting Started with EvolveShopify

## Prerequisites

- Node.js >= 18.0.0
- pnpm >= 8.0.0
- PostgreSQL database
- Shopify store and API credentials
- Claude Code CLI (optional, for AI-assisted development)

## Installation

1. Clone the repository and navigate to the project:
```bash
cd C:\Users\chris\OneDrive\Documents\EvolveShopify
```

2. Install dependencies:
```bash
pnpm install
```

3. Set up environment variables:

Copy the example file:
```bash
cp backend/.env.example backend/.env
```

Edit `backend/.env` with your configuration:
- Database connection string
- Shopify API credentials
- API configuration

4. Set up the database:

Create a PostgreSQL database and run the schema:
```bash
psql -U your_user -d evolveshopify -f backend/src/db/schema.sql
```

Or use the migration script (once implemented):
```bash
cd backend
pnpm run db:migrate
```

## Development

### Start all services

From the root directory:
```bash
pnpm dev
```

This will start:
- Backend API (port 3000)
- Admin app (port 3001)
- Storefront app (port 5173)

### Start individual services

Backend only:
```bash
cd backend
pnpm dev
```

Admin app only:
```bash
cd apps/admin
pnpm dev
```

### Work with the theme

Navigate to the theme directory:
```bash
cd theme
```

Use Shopify CLI to develop:
```bash
shopify theme dev
```

## Project Structure

```
EvolveShopify/
├── apps/
│   ├── admin/              - Shopify admin embedded app
│   └── storefront/         - Customer-facing components
├── backend/                - API server
├── packages/
│   ├── shared/            - Shared types and utilities
│   └── fitment-engine/    - Core fitment logic
├── theme/                 - Shopify theme
└── docs/                  - Documentation
```

## Model Context Protocol (MCP) Integration

This project is configured with the Shopify Dev MCP server to enable AI-assisted development with Claude Code.

### What is MCP?

The Model Context Protocol (MCP) allows AI assistants like Claude to interact with external tools and services. The Shopify Dev MCP server provides access to:
- Shopify documentation search
- Admin GraphQL API exploration
- Storefront API reference
- Functions development tools
- Liquid template reference

### Configuration

The MCP server is already configured in [.mcp.json](.mcp.json) at the project root:

```json
{
  "mcpServers": {
    "shopify-dev-mcp": {
      "type": "stdio",
      "command": "npx",
      "args": ["-y", "@shopify/dev-mcp@latest"],
      "env": {}
    }
  }
}
```

### Using MCP with Claude Code

When using Claude Code CLI in this project, the Shopify MCP server will automatically be available. You can:
- Ask questions about Shopify APIs
- Get help with Shopify Functions
- Search Shopify documentation
- Explore GraphQL schema

Example: "Show me how to create a product using the Shopify Admin API"

### Verifying MCP Installation

Check that the MCP server is running:
```bash
claude mcp list
```

Get detailed server information:
```bash
claude mcp get shopify-dev-mcp
```

## Next Steps

1. **Import Vehicle Data**: Use the admin app to import vehicle database
2. **Sync Products**: Connect your Shopify products
3. **Create Fitments**: Assign fitment data to products
4. **Test Integration**: Verify the vehicle selector and fitment badges work
5. **Deploy Theme**: Push the theme to your Shopify store

## Common Tasks

### Add a new vehicle
- Use the admin app Vehicles section
- Or POST to `/api/v1/vehicles`

### Create a fitment
- Use the admin app Fitments section
- Or POST to `/api/v1/fitments`

### Check if a product fits a vehicle
```bash
curl -X POST http://localhost:3000/api/v1/fitments/check \
  -H "Content-Type: application/json" \
  -d '{"vehicleId": 1, "productId": 1}'
```

## Troubleshooting

### Database connection issues
- Verify PostgreSQL is running
- Check DATABASE_URL in .env
- Ensure database exists

### API not starting
- Check port 3000 is available
- Verify all environment variables are set
- Check logs for errors

### Theme not loading
- Ensure Shopify CLI is installed
- Verify theme directory structure
- Check Shopify store credentials

## Resources

- [Shopify Admin API](https://shopify.dev/docs/api/admin)
- [Shopify Theme Development](https://shopify.dev/docs/themes)
- [PostgreSQL Documentation](https://www.postgresql.org/docs/)
