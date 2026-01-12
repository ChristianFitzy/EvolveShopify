import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { vehicleRoutes } from './routes/vehicles.js';
import { fitmentRoutes } from './routes/fitments.js';
import { productRoutes } from './routes/products.js';
import { garageRoutes } from './routes/garage.js';
import { errorHandler } from './middleware/errorHandler.js';

dotenv.config();

const app = express();
const port = process.env.PORT || 3000;

// Middleware
app.use(cors({
  origin: process.env.CORS_ORIGIN || '*'
}));
app.use(express.json());

// Health check
app.get('/health', (_req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

// API Routes
const apiVersion = process.env.API_VERSION || 'v1';
app.use(`/api/${apiVersion}/vehicles`, vehicleRoutes);
app.use(`/api/${apiVersion}/fitments`, fitmentRoutes);
app.use(`/api/${apiVersion}/products`, productRoutes);
app.use(`/api/${apiVersion}/garage`, garageRoutes);

// Error handling
app.use(errorHandler);

// Start server
app.listen(port, () => {
  console.log(`EvolveShopify Backend running on port ${port}`);
  console.log(`Environment: ${process.env.NODE_ENV}`);
  console.log(`API Version: ${apiVersion}`);
});
