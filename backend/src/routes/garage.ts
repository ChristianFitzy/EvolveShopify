import { Router, type IRouter } from 'express';
import { supabase } from '../db/connection.js';
import { AppError } from '../middleware/errorHandler.js';

export const garageRoutes: IRouter = Router();

// Get customer's garage
garageRoutes.get('/:customerId', async (req, res, next): Promise<any> => {
  try {
    const { customerId } = req.params;

    // Get customer garage entries with vehicle details
    const { data: garageEntries, error: garageError } = await supabase
      .from('customer_garages')
      .select(`
        id,
        nickname,
        is_primary,
        created_at,
        vehicle_id
      `)
      .eq('shopify_customer_id', customerId)
      .order('is_primary', { ascending: false })
      .order('created_at', { ascending: false });

    if (garageError) throw garageError;

    if (!garageEntries || garageEntries.length === 0) {
      return res.json({
        success: true,
        data: []
      });
    }

    // Get vehicle details for each garage entry
    const vehicleIds = garageEntries.map(entry => entry.vehicle_id);
    const { data: vehicles, error: vehiclesError } = await supabase
      .from('vehicle_details')
      .select('*')
      .in('id', vehicleIds);

    if (vehiclesError) throw vehiclesError;

    // Combine garage entries with vehicle details
    const garageWithVehicles = garageEntries.map((entry: any) => {
      const vehicle = vehicles?.find((v: any) => v.id === entry.vehicle_id);
      return {
        garage_id: entry.id,
        nickname: entry.nickname,
        is_primary: entry.is_primary,
        ...vehicle
      };
    });

    res.json({
      success: true,
      data: garageWithVehicles
    });
  } catch (error) {
    next(error);
  }
});

// Add vehicle to garage
garageRoutes.post('/:customerId/vehicles', async (req, res, next) => {
  try {
    const { customerId } = req.params;
    const { vehicleId, nickname, isPrimary } = req.body;

    if (!vehicleId) {
      throw new AppError('vehicleId is required', 400);
    }

    // Check if vehicle exists
    const { data: vehicle, error: vehicleError } = await supabase
      .from('vehicles')
      .select('id')
      .eq('id', vehicleId)
      .single();

    if (vehicleError || !vehicle) {
      throw new AppError('Vehicle not found', 404);
    }

    // If setting as primary, unset other primary vehicles
    if (isPrimary) {
      await supabase
        .from('customer_garages')
        .update({ is_primary: false })
        .eq('shopify_customer_id', customerId);
    }

    // Insert or update garage entry
    const { data, error } = await supabase
      .from('customer_garages')
      .upsert({
        shopify_customer_id: customerId,
        vehicle_id: vehicleId,
        nickname: nickname || null,
        is_primary: isPrimary || false
      }, {
        onConflict: 'shopify_customer_id,vehicle_id',
        ignoreDuplicates: false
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

// Update garage vehicle
garageRoutes.put('/:customerId/vehicles/:garageId', async (req, res, next) => {
  try {
    const { customerId, garageId } = req.params;
    const { nickname, isPrimary } = req.body;

    // If setting as primary, unset other primary vehicles
    if (isPrimary) {
      await supabase
        .from('customer_garages')
        .update({ is_primary: false })
        .eq('shopify_customer_id', customerId);
    }

    const updateData: any = {};
    if (nickname !== undefined) updateData.nickname = nickname;
    if (isPrimary !== undefined) updateData.is_primary = isPrimary;

    const { data, error } = await supabase
      .from('customer_garages')
      .update(updateData)
      .eq('id', garageId)
      .eq('shopify_customer_id', customerId)
      .select()
      .single();

    if (error) {
      if (error.code === 'PGRST116') {
        throw new AppError('Garage entry not found', 404);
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

// Remove vehicle from garage
garageRoutes.delete('/:customerId/vehicles/:garageId', async (req, res, next) => {
  try {
    const { customerId, garageId } = req.params;

    const { error } = await supabase
      .from('customer_garages')
      .delete()
      .eq('id', garageId)
      .eq('shopify_customer_id', customerId)
      .select('id')
      .single();

    if (error) {
      if (error.code === 'PGRST116') {
        throw new AppError('Garage entry not found', 404);
      }
      throw error;
    }

    res.json({
      success: true,
      message: 'Vehicle removed from garage'
    });
  } catch (error) {
    next(error);
  }
});
