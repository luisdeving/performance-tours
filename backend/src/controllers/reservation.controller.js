import * as reservationModel from '../models/reservation.model.js';
import { AppError } from '../utils/appError.js';

export async function create(req, res, next) {
  try {
    const reservation = await reservationModel.createReservation(req.body);
    res.status(201).json({
      success: true,
      message:
        'Solicitud de reserva registrada exitosamente. Un asesor se pondrá en contacto contigo.',
      data: reservation,
    });
  } catch (error) {
    next(error);
  }
}

export async function list(req, res, next) {
  try {
    const { status } = req.validatedQuery || {};
    const reservations = await reservationModel.findAll({ status });
    res.status(200).json({
      success: true,
      count: reservations.length,
      data: reservations,
    });
  } catch (error) {
    next(error);
  }
}

export async function getById(req, res, next) {
  try {
    const { id } = req.params;
    const reservation = await reservationModel.findById(id);
    if (!reservation) {
      throw new AppError(404, 'Solicitud de reserva no encontrada.');
    }
    res.status(200).json({
      success: true,
      data: reservation,
    });
  } catch (error) {
    next(error);
  }
}

export async function updateStatus(req, res, next) {
  try {
    const { id } = req.params;
    const { status } = req.body;
    const updated = await reservationModel.updateStatus(id, status);
    res.status(200).json({
      success: true,
      message: `Estado actualizado a ${status}.`,
      data: updated,
    });
  } catch (error) {
    next(error);
  }
}
