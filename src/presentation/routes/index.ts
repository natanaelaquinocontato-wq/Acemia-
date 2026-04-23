import { Router } from 'express';
import authRoutes from './authRoutes.js';
import userRoutes from './userRoutes.js';
import workoutRoutes from './workoutRoutes.js';
import exerciseRoutes from './exerciseRoutes.js';
import performanceRoutes from './performanceRoutes.js';

const router = Router();

router.use('/auth', authRoutes);
router.use('/users', userRoutes);
router.use('/workouts', workoutRoutes);
router.use('/exercises', exerciseRoutes);
router.use('/performance', performanceRoutes);

export default router;
