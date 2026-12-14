import mongoose from 'mongoose';
const { Schema } = mongoose;

import ModelNames from './modelNames.js';
import CalendarPermissions from './calendarPermissions.js';

const calendarPreferenceSchema = new Schema({
    user: { type: Schema.Types.ObjectId, ref: ModelNames.User, required: true },
    calendar: { type: Schema.Types.ObjectId, ref: ModelNames.Calendar, required: true },
    color: String,
    is_hidden: Boolean,
    is_muted: Boolean,
    is_favorited: Boolean,
});

calendarPreferenceSchema.index({ user: 1, calendar: 1 }, { unique: true });

const calendarSchema = new Schema({
    title: { type: String, required: true },
    description: String,
    owner: {
        type: Schema.Types.ObjectId,
        ref: ModelNames.User,
        required: true,
    },
    members: [{
        user: {
            type: Schema.Types.ObjectId,
            ref: ModelNames.User,
            required: true,
        },
        permissions: {
            [CalendarPermissions.CanCreateEvents]: { type: Boolean, default: false },
            [CalendarPermissions.CanEditEvents]: { type: Boolean, default: false },   // events of other people
            [CalendarPermissions.CanDeleteEvents]: { type: Boolean, default: false }, // events of other people
            [CalendarPermissions.CanInviteUsers]: { type: Boolean, default: false },
            [CalendarPermissions.CanManageMembers]: { type: Boolean, default: false }, // change perms, remove from calendar
            [CalendarPermissions.CanEditCalendar]: { type: Boolean, default: false },
            [CalendarPermissions.CanManageCategories]: { type: Boolean, default: false },
            updated_at: { type: Date, default: Date.now },
        },
        joined_at: { type: Date, default: Date.now },
    }],
    color: String,
    created_at: { type: Date, default: Date.now },
    updated_at: { type: Date, default: Date.now },
    is_default: { type: Boolean, default: false }, //can't delete
    is_holiday: { type: Boolean, default: false }, //can't delete
    is_archived: { type: Boolean, default: false },
});

calendarSchema.index({ owner: 1, is_default: 1 }, { unique: true, partialFilterExpression: { is_default: true } });
calendarSchema.index({ owner: 1, is_holiday: 1 }, { unique: true, partialFilterExpression: { is_holiday: true } });

calendarSchema.methods.is_delitable = function() {
    return !this.is_default && !this.is_holiday;
}

calendarSchema.pre('findOneAndDelete', async function () {
    const calendar = await this.model.findOne(this.getFilter());
    if (!calendar) return;

    const Event = mongoose.model(ModelNames.Event);
    const events = await Event.find({ calendar: calendar._id }, '_id');
    await mongoose.model(ModelNames.EventModification).deleteMany({ event: { $in: events.map((e) => e._id) } });
    await Event.deleteMany({ calendar: calendar._id });
    await mongoose.model(ModelNames.Category).deleteMany({ calendar: calendar._id });
    await mongoose.model(ModelNames.Invite).deleteMany({ calendar: calendar._id });
});

const DbCalendar = mongoose.model(ModelNames.Calendar, calendarSchema);
const DbCalendarPreferences = mongoose.model(ModelNames.CalendarPreferences, calendarPreferenceSchema);

export {
  DbCalendar,
  DbCalendarPreferences
};
