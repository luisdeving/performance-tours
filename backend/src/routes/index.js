import { Router } from 'express';
import authRoutes from './auth.routes.js';
import reservationRoutes from './reservation.routes.js';
import serviceRoutes from './service.routes.js';

const router = Router();

router.get('/health', (_req, res) => {
  res.status(200).json({
    success: true,
    status: 'ok',
    service: 'performance-tours-api',
    timestamp: new Date().toISOString(),
  });
});

router.use('/auth', authRoutes);
router.use('/services', serviceRoutes);
router.use('/reservations', reservationRoutes);

export default router;
