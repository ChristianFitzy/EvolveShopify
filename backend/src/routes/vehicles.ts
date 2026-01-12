import { Router, type IRouter } from 'express';
import { supabase } from '../db/connection.js';
import { AppError } from '../middleware/errorHandler.js';

export const vehicleRoutes: IRouter = Router();

// Get all years
vehicleRoutes.get('/years', async (_req, res, next) => {
  try {
    const { data, error } = await supabase
      .from('vehicles')
      .select('year')
      .order('year', { ascending: false });

    if (error) throw error;

    // Get unique years
    const uniqueYears = [...new Set(data?.map(v => v.year) || [])];

    res.json({
      success: true,
      data: uniqueYears
    });
  } catch (error) {
    next(error);
  }
});

// Get makes by year
vehicleRoutes.get('/makes', async (req, res, next) => {
  try {
    const { year } = req.query;

    let query = supabase
      .from('vehicles')
      .select(`
        make_id,
        vehicle_makes!inner(id, name)
      `);

    if (year) {
      query = query.eq('year', year);
    }

    const { data, error } = await query;

    if (error) throw error;

    // Extract unique makes
    const makesMap = new Map();
    data?.forEach((item: any) => {
      const make = Array.isArray(item.vehicle_makes) ? item.vehicle_makes[0] : item.vehicle_makes;
      if (make && !makesMap.has(make.id)) {
        makesMap.set(make.id, { id: make.id, name: make.name });
      }
    });

    const makes = Array.from(makesMap.values()).sort((a: any, b: any) => a.name.localeCompare(b.name));

    res.json({
      success: true,
      data: makes
    });
  } catch (error) {
    next(error);
  }
});

// Get models by year and make
vehicleRoutes.get('/models', async (req, res, next) => {
  try {
    const { year, makeId } = req.query;

    if (!makeId) {
      throw new AppError('makeId is required', 400);
    }

    let query = supabase
      .from('vehicles')
      .select(`
        model_id,
        vehicle_models!inner(id, name)
      `)
      .eq('make_id', makeId);

    if (year) {
      query = query.eq('year', year);
    }

    const { data, error } = await query;

    if (error) throw error;

    // Extract unique models
    const modelsMap = new Map();
    data?.forEach((item: any) => {
      const model = Array.isArray(item.vehicle_models) ? item.vehicle_models[0] : item.vehicle_models;
      if (model && !modelsMap.has(model.id)) {
        modelsMap.set(model.id, { id: model.id, name: model.name });
      }
    });

    const models = Array.from(modelsMap.values()).sort((a: any, b: any) => a.name.localeCompare(b.name));

    res.json({
      success: true,
      data: models
    });
  } catch (error) {
    next(error);
  }
});

// Get submodels
vehicleRoutes.get('/submodels', async (req, res, next) => {
  try {
    const { year, makeId, modelId } = req.query;

    if (!makeId || !modelId) {
      throw new AppError('makeId and modelId are required', 400);
    }

    let query = supabase
      .from('vehicles')
      .select(`
        submodel_id,
        vehicle_submodels!inner(id, name)
      `)
      .eq('make_id', makeId)
      .eq('model_id', modelId);

    if (year) {
      query = query.eq('year', year);
    }

    const { data, error } = await query;

    if (error) throw error;

    // Extract unique submodels
    const submodelsMap = new Map();
    data?.forEach((item: any) => {
      const submodel = Array.isArray(item.vehicle_submodels) ? item.vehicle_submodels[0] : item.vehicle_submodels;
      if (submodel && !submodelsMap.has(submodel.id)) {
        submodelsMap.set(submodel.id, { id: submodel.id, name: submodel.name });
      }
    });

    const submodels = Array.from(submodelsMap.values()).sort((a: any, b: any) => a.name.localeCompare(b.name));

    res.json({
      success: true,
      data: submodels
    });
  } catch (error) {
    next(error);
  }
});

// Get vehicle by ID
vehicleRoutes.get('/:id', async (req, res, next) => {
  try {
    const { id } = req.params;

    const { data, error } = await supabase
      .from('vehicle_details')
      .select('*')
      .eq('id', id)
      .single();

    if (error) {
      if (error.code === 'PGRST116') {
        throw new AppError('Vehicle not found', 404);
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

// Search vehicles
vehicleRoutes.get('/', async (req, res, next) => {
  try {
    const { year, makeId, modelId, submodelId, limit = 100, offset = 0 } = req.query;

    let query = supabase
      .from('vehicle_details')
      .select('*', { count: 'exact' });

    if (year) {
      query = query.eq('year', year);
    }

    if (makeId) {
      query = query.eq('make_id', makeId);
    }

    if (modelId) {
      query = query.eq('model_id', modelId);
    }

    if (submodelId) {
      query = query.eq('submodel_id', submodelId);
    }

    query = query
      .order('year', { ascending: false })
      .order('make', { ascending: true })
      .order('model', { ascending: true })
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
