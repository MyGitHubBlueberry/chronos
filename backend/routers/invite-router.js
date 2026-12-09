import express from 'express';
import authenticateToken from '../middlewares/auth-middleware.js'

import inv from '../controllers/invite-controller.js';

const router = express.Router();

router.get("/:token",
  inv.view);
router.post("/:token/accept",
  authenticateToken,
  inv.accept);
router.post("/:token/decline",
  authenticateToken,
  inv.decline);

export default router;
