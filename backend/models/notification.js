import mongoose from 'mongoose';
import ModelNames from './modelNames.js';
import NotificationTypes from './notificationTypes.js';

const { Schema } = mongoose;

const notificationSchema = new Schema({
    user: { type: Schema.Types.ObjectId, ref: ModelNames.User, required: true },
    calendar: { type: Schema.Types.ObjectId, ref: ModelNames.Calendar, required: true },
    type: { type: String, enum: Object.values(NotificationTypes), required: true },
    ref_type: { type: String, enum: [ModelNames.Invite, ModelNames.Event, ModelNames.Calendar], required: true },
    ref: { type: Schema.Types.ObjectId, refPath: 'ref_type', required: true },
    actor: { type: Schema.Types.ObjectId, ref: ModelNames.User },
    payload: Schema.Types.Mixed,
    key: { type: String, required: true, select: false },
    read_at: { type: Date, default: null },
    created_at: { type: Date, default: Date.now },
});

notificationSchema.index({ user: 1, created_at: -1, _id: -1 });
notificationSchema.index({ user: 1, read_at: 1 });
notificationSchema.index({ user: 1, type: 1, read_at: 1 });
notificationSchema.index({ user: 1, key: 1 }, { unique: true });

export default mongoose.model(ModelNames.Notification, notificationSchema);
