import express from 'express';
import { register, login, getMe, logout } from '../controllers/auth.controller.js';
import { protect } from '../middlewares/auth.middleware.js';
import { body } from 'express-validator';

const router = express.Router();

const registerVal = [
  body('name').notEmpty().withMessage('Name is required'),
  body('email').isEmail().withMessage('Valid email is required'),
  body('password').isLength({ min: 6 }).withMessage('Password must be at least 6 characters long'),
];

const loginVal = [
  body('email').isEmail().withMessage('Valid email is required'),
  body('password').notEmpty().withMessage('Password is required'),
];

router.post('/register', registerVal, register as any);
router.post('/login', loginVal, login as any);
router.get('/me', protect as any, getMe as any);
router.post('/logout', protect as any, logout as any);

export default router;
