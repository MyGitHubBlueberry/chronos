import express from 'express';

import invite from '../controllers/invite-controller.js';
import authenticateToken from '../middlewares/auth-middleware.js';
import validate from '../middlewares/validate-middleware.js';
import paginate from '../middlewares/pagination-middleware.js';
import { loadInviteRecipient, loadInvite } from '../middlewares/invite-middleware.js';
import { inviteParamsSchema, inviteTokenSchema, inviteQuerySchema } from '../validators/invite-validator.js';

const router = express.Router();

router.get('/preview/:token', invite.preview);
router.post('/join/:token', authenticateToken, invite.acceptJoinLink);

router.use(authenticateToken, loadInviteRecipient);

router.get('/', validate(inviteQuerySchema, 'query'), paginate(), invite.getAll);
router.post('/accept', validate(inviteTokenSchema), loadInvite, invite.accept);
router.post('/decline', validate(inviteTokenSchema), loadInvite, invite.decline);
router.get('/:invite_id', validate(inviteParamsSchema, 'params'), loadInvite, invite.get);
router.post('/:invite_id/accept', validate(inviteParamsSchema, 'params'), loadInvite, invite.accept);
router.post('/:invite_id/decline', validate(inviteParamsSchema, 'params'), loadInvite, invite.decline);

export default router;
