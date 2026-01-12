# Supabase MCP Server Setup Guide

## ✅ Installation Complete

The Supabase MCP (Model Context Protocol) server has been successfully installed in your EvolveShopify project!

## Current Status

- **Installation Location**: [.mcp.json](.mcp.json) (project-scoped)
- **Server URL**: `https://mcp.supabase.com/mcp`
- **Transport Type**: HTTP
- **Status**: ⚠ Needs Authentication

## Next Steps

### 1. Authenticate with Supabase

To authenticate and connect to your Supabase project:

```bash
# In Claude Code, use the /mcp command
> /mcp
```

Then:
1. Select the "supabase" server from the list
2. Follow the browser OAuth flow to authenticate
3. Select the organization containing your Supabase project
4. Grant the necessary permissions

### 2. Configure Project-Specific Settings

You can enhance the configuration by adding query parameters for your specific project:

**Option A: Edit [.mcp.json](.mcp.json) manually:**

```json
{
  "mcpServers": {
    "supabase": {
      "type": "http",
      "url": "https://mcp.supabase.com/mcp?project_ref=YOUR_PROJECT_REF&read_only=false"
    }
  }
}
```

**Option B: Use environment variables:**

```json
{
  "mcpServers": {
    "supabase": {
      "type": "http",
      "url": "https://mcp.supabase.com/mcp?project_ref=${SUPABASE_PROJECT_REF}"
    }
  }
}
```

Then add to your [.env](.env):
```
SUPABASE_PROJECT_REF=your-project-reference-id
```

### 3. Find Your Project Reference ID

1. Go to [https://supabase.com/dashboard](https://supabase.com/dashboard)
2. Open your project
3. Navigate to **Project Settings** > **General**
4. Copy the **Reference ID** (looks like: `abcdefghijklmnop`)

### 4. Test the Connection

Once authenticated, you can test the connection by asking Claude Code to:

- List your database tables
- Query specific data
- Check your database schema
- Access storage buckets

Example prompts:
```
"Show me all tables in my Supabase database"
"What's the schema of the vehicles table?"
"Query the first 10 rows from the products table"
```

## Configuration Options

### Query Parameters

You can add these to the URL for more control:

- **`project_ref=<id>`**: Restrict access to a specific project (recommended)
- **`read_only=true`**: Enable read-only mode for safety
- **`features=<list>`**: Specify which tool groups to enable (database,storage,auth)

Example with all options:
```
https://mcp.supabase.com/mcp?project_ref=abc123&read_only=true&features=database,storage
```

### Security Best Practices

⚠️ **Important Security Notes:**

1. **Development Use Only**: This MCP server is designed for development/testing, not production
2. **Project Scoping**: Always use `project_ref` parameter to restrict access
3. **Read-Only Mode**: Consider using `read_only=true` when working with real data
4. **Feature Restriction**: Only enable the features you need

## Local Development

If you're running Supabase locally with the CLI:

```bash
supabase start
```

The local MCP endpoint will be available at:
```
http://localhost:54321/mcp
```

You can add a local server configuration:

```bash
claude mcp add --transport http supabase-local --scope project http://localhost:54321/mcp
```

## Available MCP Servers

Your project now has:

1. **shopify-dev-mcp**: Shopify development tools (already connected ✓)
2. **supabase**: Database and backend services (needs authentication ⚠)

View server status anytime with:
```bash
claude mcp list
```

## What You Can Do With Supabase MCP

Once authenticated, Claude Code can:

- ✅ Query database tables
- ✅ Execute SQL statements
- ✅ Manage database schema
- ✅ Access storage buckets
- ✅ View authentication users
- ✅ Real-time subscription management
- ✅ Edge function deployment

## Troubleshooting

### Server Needs Authentication
Run `/mcp` in Claude Code and authenticate with your Supabase account.

### Connection Issues
Check your internet connection and verify the Supabase service status at [status.supabase.com](https://status.supabase.com).

### Reset Project Choices
If you need to reset MCP server approval decisions:
```bash
claude mcp reset-project-choices
```

### Remove Server
To remove the Supabase MCP server:
```bash
claude mcp remove supabase
```

## Resources

- [Supabase MCP Documentation](https://supabase.com/docs/guides/getting-started/mcp)
- [GitHub - supabase-community/supabase-mcp](https://github.com/supabase-community/supabase-mcp)
- [Model Context Protocol Specification](https://modelcontextprotocol.io/)

## Integration with EvolveShopify

This MCP server aligns with **Phase 1.1** of your project scope: "Database Migration to Supabase"

Next steps in your migration:
- [ ] Create Supabase project
- [ ] Convert PostgreSQL schema to Supabase SQL
- [ ] Set up Row Level Security (RLS) policies
- [ ] Update backend to use `@supabase/supabase-js`
- [ ] Test all CRUD operations

---

**Installation Date**: 2025-12-31
**Configuration File**: [.mcp.json](.mcp.json)
**Project**: EvolveShopify v1.0.0