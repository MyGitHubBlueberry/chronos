import express from 'express';
import notification from '../controllers/notification-controller.js';
import authenticateToken from '../middlewares/auth-middleware.js';
import validate from '../middlewares/validate-middleware.js';
import paginate from '../middlewares/pagination-middleware.js';
import { notificationQuerySchema, notificationParamsSchema } from '../validators/notification-validator.js';

const router = express.Router();

router.use(authenticateToken);
router.get('/', validate(notificationQuerySchema, 'query'), paginate(), notification.getAll);
router.patch('/read-all', notification.readAll);
router.patch('/:id/read', validate(notificationParamsSchema, 'params'), notification.read);

export default router;
