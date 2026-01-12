import { Router, type IRouter } from 'express';
import { supabase } from '../db/connection.js';
import { AppError } from '../middleware/errorHandler.js';

export const productRoutes: IRouter = Router();

// Get all products
productRoutes.get('/', async (req, res, next) => {
  try {
    const { limit = 100, offset = 0, search } = req.query;

    let query = supabase
      .from('products')
      .select('*', { count: 'exact' });

    if (search) {
      query = query.or(`title.ilike.%${search}%,sku.ilike.%${search}%`);
    }

    query = query
      .order('title', { ascending: true })
      .range(
        parseInt(offset as string),
        parseInt(offset as string) + parseInt(limit as string) - 1
      );

    const { data, error, count } = await query;

    if (error) throw error;

    res.json({
      success: true,
      data: data || [],
      pagination: {
        limit: parseInt(limit as string),
        offset: parseInt(offset as string),
        total: count || 0
      }
    });
  } catch (error) {
    next(error);
  }
});

// Get product by ID
productRoutes.get('/:id', async (req, res, next) => {
  try {
    const { id } = req.params;

    const { data: product, error: productError } = await supabase
      .from('products')
      .select('*')
      .eq('id', id)
      .single();

    if (productError) {
      if (productError.code === 'PGRST116') {
        throw new AppError('Product not found', 404);
      }
      throw productError;
    }

    // Get fitments for this product
    const { data: fitments, error: fitmentsError } = await supabase
      .from('fitment_details')
      .select('*')
      .eq('product_id', id);

    if (fitmentsError) throw fitmentsError;

    res.json({
      success: true,
      data: {
        ...product,
        fitments: fitments || []
      }
    });
  } catch (error) {
    next(error);
  }
});

// Create product
productRoutes.post('/', async (req, res, next) => {
  try {
    const { shopifyProductId, shopifyVariantId, title, sku, isUniversal } = req.body;

    if (!shopifyProductId || !title) {
      throw new AppError('shopifyProductId and title are required', 400);
    }

    const { data, error } = await supabase
      .from('products')
      .insert({
        shopify_product_id: shopifyProductId,
        shopify_variant_id: shopifyVariantId || null,
        title,
        sku: sku || null,
        is_universal: isUniversal || false
      })
      .select()
      .single();

    if (error) throw error;

    res.status(201).json({
      success: true,
      data
    });
  } catch (error) {
    next(error);
  }
});

// Update product
productRoutes.put('/:id', async (req, res, next) => {
  try {
    const { id } = req.params;
    const { title, sku, isUniversal } = req.body;

    const updateData: any = {};
    if (title !== undefined) updateData.title = title;
    if (sku !== undefined) updateData.sku = sku;
    if (isUniversal !== undefined) updateData.is_universal = isUniversal;

    const { data, error } = await supabase
      .from('products')
      .update(updateData)
      .eq('id', id)
      .select()
      .single();

    if (error) {
      if (error.code === 'PGRST116') {
        throw new AppError('Product not found', 404);
      }
      throw error;
    }

    res.json({
      success: true,
      data
    });
  } catch (error) {
    next(error);
  }
});

// Sync product from Shopify
productRoutes.post('/sync/:shopifyProductId', async (_req, res, next) => {
  try {
    // TODO: Implement Shopify API integration to fetch product details
    // For now, return placeholder

    res.json({
      success: true,
      message: 'Product sync endpoint - implementation pending'
    });
  } catch (error) {
    next(error);
  }
});
