import mongoose from 'mongoose';
const { Schema } = mongoose;

import ModelNames from './modelNames.js';
import EventTypes from './eventTypes.js';
import RecurrenceFrequencies from './recurrenceFrequencies.js';
import RecurrenceModes from './recurrenceModes.js';
import RecurrenceEndModes from './recurrenceEndModes.js';
import RecurrenceOrdinals from './recurrenceOrdinals.js';
import RecurrenceEditScopes from './recurrenceEditScopes.js';
import ReminderAnchors from './reminderAnchors.js';
import ReminderOffsetUnits from './reminderOffsetUnits.js';

const recurrenceSchema = new Schema({
    frequency: { type: String, enum: Object.values(RecurrenceFrequencies), required: true },
    interval: { type: Number, default: 1, min: 1 },

    weekly: {
        days_of_week: [{ type: Number, min: 0, max: 6 }],
    },

    monthly: {
        mode: { type: String, enum: [RecurrenceModes.DayOfMonth, RecurrenceModes.WeekdayOrdinal] },
        day_of_month: { type: Number, min: 1, max: 31 },
        is_last_day_of_month: Boolean, // overrides day_of_month when true
        // 'weekday_ordinal'
        ordinal: { type: String, enum: Object.values(RecurrenceOrdinals) },
        days_of_week: [{ type: Number, min: 0, max: 6 }],
    },

    yearly: {
        mode: { type: String, enum: [RecurrenceModes.Date, RecurrenceModes.WeekdayOrdinal] },
        month: { type: Number, min: 1, max: 12 },
        // 'date'
        day_of_month: { type: Number, min: 1, max: 31 },

        // 'weekday_ordinal'
        ordinal: { type: String, enum: Object.values(RecurrenceOrdinals) },
        days_of_week: [{ type: Number, min: 0, max: 6 }],
    },

    end: {
        mode: { type: String, enum: Object.values(RecurrenceEndModes), default: RecurrenceEndModes.Never },
        count: Number,
        until_at: Date,
    },
}, { _id: false });

const occurrenceAttendeeSchema = new Schema({
    user: { type: Schema.Types.ObjectId, ref: ModelNames.User, required: true },
    occurrence_start_at: { type: Date, required: true },
}, { _id: false });

const eventSchema = new Schema({
    title: { type: String, required: true },
    description: String,
    calendar: { type: Schema.Types.ObjectId, ref: ModelNames.Calendar, required: true },
    author: { type: Schema.Types.ObjectId, ref: ModelNames.User, required: true },
    start_at: { type: Date, required: true },
    end_at: Date,
    is_all_day: { type: Boolean, default: false },
    color: String,
    category: { type: Schema.Types.ObjectId, ref: ModelNames.Category },
    recurrence: recurrenceSchema,
    attendees: [{ type: Schema.Types.ObjectId, ref: ModelNames.User, required: true }],
    occurrence_attendees: [occurrenceAttendeeSchema],
    holiday_key: String,
    notified_at: { type: Date, default: null, select: false },
    notification_claimed_at: { type: Date, default: null, select: false },
}, { discriminatorKey: 'type' });

eventSchema.index({ calendar: 1, start_at: 1 });
eventSchema.index({ attendees: 1 });
eventSchema.index({ 'occurrence_attendees.user': 1 });
eventSchema.index({ notified_at: 1, start_at: 1 });
eventSchema.index({ calendar: 1, holiday_key: 1 }, { unique: true, partialFilterExpression: { holiday_key: { $type: 'string' } } });

eventSchema.pre('findOneAndDelete', async function () {
    const event = await this.model.findOne(this.getFilter());
    if (!event) return;

    await mongoose.model(ModelNames.EventModification).deleteMany({ event: event._id });
    await mongoose.model(ModelNames.DirectInvite).deleteMany({ event: event._id });
    await mongoose.model(ModelNames.Notification).deleteMany({ ref: event._id, ref_type: ModelNames.Event });
    await this.model.deleteMany({ related_event: event._id, type: EventTypes.Reminder });
});

const Event = mongoose.model(ModelNames.Event, eventSchema);

const Arrangement = Event.discriminator(EventTypes.Arrangement, new Schema({
    duration_minutes: Number, // used to compute end_at when the user doesn't supply one
}));

const Task = Event.discriminator(EventTypes.Task, new Schema({
    is_done: { type: Boolean, default: false },
}));

const Reminder = Event.discriminator(EventTypes.Reminder, new Schema({
    related_event: { type: Schema.Types.ObjectId, ref: ModelNames.Event },
    related_occurrence_start_at: Date,
    // Absent: inferred from related_occurrence_start_at (set -> 'this', null -> 'all') for documents created before this field existed.
    occurrence_scope: { type: String, enum: Object.values(RecurrenceEditScopes) },
    anchor: {
        type: String,
        enum: Object.values(ReminderAnchors),
        default: ReminderAnchors.Absolute,
    },
    offset: Number,
    offset_unit: {
        type: String,
        enum: Object.values(ReminderOffsetUnits),
    },
}));

export default Event;
export { Arrangement, Reminder, Task };
