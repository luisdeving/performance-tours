import { ROLES } from '../constants/enums.js';
import * as serviceModel from '../models/service.model.js';
import { AppError } from '../utils/appError.js';

export async function list(req, res, next) {
  try {
    const query = req.validatedQuery || {};
    const isAdmin = Boolean(req.user && req.user.role === ROLES.ADMIN);
    const includeInactive = isAdmin && Boolean(query.includeInactive);

    const services = await serviceModel.findAll({
      category: query.category,
      region: query.region,
      search: query.search,
      featured: query.featured,
      includeInactive,
    });

    res.status(200).json({
      success: true,
      count: services.length,
      data: services,
    });
  } catch (error) {
    next(error);
  }
}

export async function getById(req, res, next) {
  try {
    const { id } = req.params;
    const isAdmin = Boolean(req.user && req.user.role === ROLES.ADMIN);

    const service = await serviceModel.findById(id, {
      includeInactive: isAdmin,
    });

    if (!service) {
      throw new AppError(404, 'Servicio no encontrado.');
    }

    res.status(200).json({
      success: true,
      data: service,
    });
  } catch (error) {
    next(error);
  }
}

export async function create(req, res, next) {
  try {
    const service = await serviceModel.create(req.body);
    res.status(201).json({
      success: true,
      message: 'Servicio creado exitosamente.',
      data: service,
    });
  } catch (error) {
    next(error);
  }
}

export async function update(req, res, next) {
  try {
    const { id } = req.params;
    const service = await serviceModel.update(id, req.body);
    res.status(200).json({
      success: true,
      message: 'Servicio actualizado exitosamente.',
      data: service,
    });
  } catch (error) {
    next(error);
  }
}

export async function remove(req, res, next) {
  try {
    const { id } = req.params;
    const result = await serviceModel.remove(id);
    const message =
      result.action === 'deactivated'
        ? 'El servicio tiene solicitudes asociadas y fue desactivado lógicamente.'
        : 'Servicio eliminado del catálogo.';

    res.status(200).json({
      success: true,
      message,
      data: result,
    });
  } catch (error) {
    next(error);
  }
}
