import DbEventModification from '../models/eventModification.js';
import { NotFoundError } from '../utils/error.js';
import { ERROR_MESSAGES } from '../utils/error-messages.js';

export async function loadModification(req, res, next) {
  const modification = await DbEventModification.findOne({ _id: req.params.modification_id, event: req.event._id });
  if (!modification) throw new NotFoundError(ERROR_MESSAGES.MISSING_MODIFICATION);
  if (req.occurrenceDates && !req.occurrenceDates.some(date => date.getTime() === modification.occurrence_start_at.getTime())) {
    throw new NotFoundError(ERROR_MESSAGES.MISSING_MODIFICATION);
  }

  req.modification = modification;
  next();
}
