import DbCalendar from '../models/calendar.js';
import { NotFoundError, ForbiddenError } from '../utils/error.js';
import { ERROR_MESSAGES } from '../utils/error-messages.js';

export default class CalendarController {
    static async create(req, res) {
        await DbCalendar.create({
            owner: req.user.id,
            ...req.body
        });
        res.status(201);
    }

    static async get(req, res) {
        res.json(req.calendar);
    }

    static async getAll(req, res) {
        DbCalendar.findAndCount();//todo
    }

    static async update(req, res) {
        Object.assign(req.calendar, req.body);
        await req.calendar.save();
        res.json(req.calendar);
    }

    static async delete(req, res) {
        if (!req.calendar.is_delitable()) {
            throw new ForbiddenError(ERROR_MESSAGES.INSUFFICIENT_PRIVILEGES);
        }
        await DbCalendar.findByIdAndDelete(req.params.id);
        res.status(204).end();
    }
}
