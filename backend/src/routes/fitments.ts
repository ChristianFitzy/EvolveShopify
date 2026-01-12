import { Router, type IRouter } from 'express';
import { supabase } from '../db/connection.js';
import { AppError } from '../middleware/errorHandler.js';

export const fitmentRoutes: IRouter = Router();

// Get fitments for a product
fitmentRoutes.get('/product/:productId', async (req, res, next) => {
  try {
    const { productId } = req.params;

    const { data, error } = await supabase
      .from('fitment_details')
      .select('*')
      .eq('product_id', productId);

    if (error) throw error;

    res.json({
      success: true,
      data: data || []
    });
  } catch (error) {
    next(error);
  }
});

// Check if vehicle fits product
fitmentRoutes.post('/check', async (req, res, next): Promise<any> => {
  try {
    const { vehicleId, productId } = req.body;

    if (!vehicleId || !productId) {
      throw new AppError('vehicleId and productId are required', 400);
    }

    // Get vehicle details
    const { data: vehicle, error: vehicleError } = await supabase
      .from('vehicle_details')
      .select('*')
      .eq('id', vehicleId)
      .single();

    if (vehicleError || !vehicle) {
      throw new AppError('Vehicle not found', 404);
    }

    // Check if product is universal
    const { data: product, error: productError } = await supabase
      .from('products')
      .select('is_universal')
      .eq('id', productId)
      .single();

    if (productError) throw productError;

    if (product?.is_universal) {
      return res.json({
        success: true,
        data: { fits: true, reason: 'universal' }
      });
    }

    // Get product fitments
    const { data: fitments, error: fitmentError } = await supabase
      .from('fitments')
      .select('*')
      .eq('product_id', productId);

    if (fitmentError) throw fitmentError;

    // Check fitments
    const fits = (fitments || []).some(fitment => {
      return (
        vehicle.year >= fitment.year_start &&
        vehicle.year <= fitment.year_end &&
        fitment.make_id === vehicle.make_id &&
        fitment.model_id === vehicle.model_id
      );
    });

    res.json({
      success: true,
      data: { fits, reason: fits ? 'specific_fitment' : 'no_match' }
    });
  } catch (error) {
    next(error);
  }
});

// Get products that fit a vehicle
fitmentRoutes.get('/vehicle/:vehicleId/products', async (req, res, next) => {
  try {
    const { vehicleId } = req.params;
    const { limit = 100, offset = 0 } = req.query;

    // Get vehicle details
    const { data: vehicle, error: vehicleError } = await supabase
      .from('vehicle_details')
      .select('*')
      .eq('id', vehicleId)
      .single();

    if (vehicleError || !vehicle) {
      throw new AppError('Vehicle not found', 404);
    }

    // Get universal products
    const { data: universalProducts, error: universalError } = await supabase
      .from('products')
      .select('*')
      .eq('is_universal', true);

    if (universalError) throw universalError;

    // Get products with specific fitments
    const { data: fitments, error: fitmentsError } = await supabase
      .from('fitments')
      .select(`
        product_id,
        products (*)
      `)
      .lte('year_start', vehicle.year)
      .gte('year_end', vehicle.year)
      .eq('make_id', vehicle.make_id)
      .eq('model_id', vehicle.model_id);

    if (fitmentsError) throw fitmentsError;

    // Combine and deduplicate products
    const fittingProducts = [...(universalProducts || [])];
    fitments?.forEach((fitment: any) => {
      const product = Array.isArray(fitment.products) ? fitment.products[0] : fitment.products;
      if (product && !fittingProducts.find((p: any) => p.id === product.id)) {
        fittingProducts.push(product);
      }
    });

    // Sort by title
    fittingProducts.sort((a: any, b: any) => (a.title || '').localeCompare(b.title || ''));

    // Apply pagination
    const startIndex = parseInt(offset as string);
    const endIndex = startIndex + parseInt(limit as string);
    const paginatedProducts = fittingProducts.slice(startIndex, endIndex);

    res.json({
      success: true,
      data: paginatedProducts,
      pagination: {
        limit: parseInt(limit as string),
        offset: parseInt(offset as string),
        total: fittingProducts.length
      }
    });
  } catch (error) {
    next(error);
  }
});

// Create fitment
fitmentRoutes.post('/', async (req, res, next) => {
  try {
    const { productId, yearStart, yearEnd, makeId, modelId, notes } = req.body;

    if (!productId || !yearStart || !yearEnd || !makeId || !modelId) {
      throw new AppError('Missing required fields', 400);
    }

    const { data, error } = await supabase
      .from('fitments')
      .insert({
        product_id: productId,
        year_start: yearStart,
        year_end: yearEnd,
        make_id: makeId,
        model_id: modelId,
        notes: notes || null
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

// Update fitment
fitmentRoutes.put('/:id', async (req, res, next) => {
  try {
    const { id } = req.params;
    const { yearStart, yearEnd, makeId, modelId, notes } = req.body;

    const updateData: any = {};
    if (yearStart !== undefined) updateData.year_start = yearStart;
    if (yearEnd !== undefined) updateData.year_end = yearEnd;
    if (makeId !== undefined) updateData.make_id = makeId;
    if (modelId !== undefined) updateData.model_id = modelId;
    if (notes !== undefined) updateData.notes = notes;

    const { data, error } = await supabase
      .from('fitments')
      .update(updateData)
      .eq('id', id)
      .select()
      .single();

    if (error) {
      if (error.code === 'PGRST116') {
        throw new AppError('Fitment not found', 404);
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

// Delete fitment
fitmentRoutes.delete('/:id', async (req, res, next) => {
  try {
    const { id } = req.params;

    const { error } = await supabase
      .from('fitments')
      .delete()
      .eq('id', id)
      .select('id')
      .single();

    if (error) {
      if (error.code === 'PGRST116') {
        throw new AppError('Fitment not found', 404);
      }
      throw error;
    }

    res.json({
      success: true,
      message: 'Fitment deleted successfully'
    });
  } catch (error) {
    next(error);
  }
});
