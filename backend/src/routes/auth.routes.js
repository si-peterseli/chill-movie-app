import { Router } from 'express';
import * as authController from '../controllers/auth.controller.js';
import { authenticate } from '../middlewares/auth.middleware.js';

const router = Router();

// Publik
router.post('/register', authController.register);
router.post('/login', authController.login);

router.post('/refresh', authController.refresh);
router.post('/logout', authController.logout);

// Terproteksi
router.post('/logout-all', authenticate, authController.logoutAll);
router.get('/me', authenticate, authController.me);

export default router;