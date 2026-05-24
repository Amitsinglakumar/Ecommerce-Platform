import express from 'express';
import { protect } from '../middlewares/auth.middleware.js';

const router = express.Router();

router.get('/profile', protect as any, async (req: any, res: any) => {
  res.json(req.user);
});

export default router;
