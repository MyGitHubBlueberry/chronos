import mongoose from 'mongoose';
const { Schema } = mongoose;

import ModelNames from './modelNames.js';
import InviteTypes from './inviteTypes.js';
import InviteStatuses from './inviteStatuses.js';

const inviteSchema = new Schema({
    calendar: { type: Schema.Types.ObjectId, ref: ModelNames.Calendar, required: true },
    created_by: { type: Schema.Types.ObjectId, ref: ModelNames.User, required: true },

    token_hash: { type: String, unique: true, sparse: true },

    created_at: { type: Date, default: Date.now },
}, { discriminatorKey: 'type' });

inviteSchema.index({ calendar: 1 });
inviteSchema.methods.getPublicFields = function() {
  const {
    token_hash,
    ...publicFields
  } = this.toObject();

  if (this.type === InviteTypes.JoinLink) {
    publicFields.status = publicFields.expires_at && publicFields.expires_at <= new Date()
      ? InviteStatuses.Expired
      : InviteStatuses.Pending;
  } else if (publicFields.status === InviteStatuses.Pending && publicFields.expires_at && publicFields.expires_at <= new Date()) {
    publicFields.status = InviteStatuses.Expired;
  }

  if (publicFields.event === null) {
    delete publicFields.event;
  }

  if (publicFields.occurrence_start_at === null) {
    delete publicFields.occurrence_start_at;
  }

  return publicFields;
}

const Invite = mongoose.model(ModelNames.Invite, inviteSchema);


const directInviteSchema = new Schema({
    // set when registered
    invited_user: { type: Schema.Types.ObjectId, ref: ModelNames.User },
    // set when not registered yet
    invited_email: String,

    // invite to event only if set
    event: { type: Schema.Types.ObjectId, ref: ModelNames.Event },
    occurrence_start_at: Date,

    status: { type: String, enum: Object.values(InviteStatuses), default: InviteStatuses.Pending },

    expires_at: { type: Date, default: () => new Date(Date.now() + 7 * 86400000) },
});

directInviteSchema.index({ event: 1 });
directInviteSchema.index(
    { invited_user: 1, calendar: 1, event: 1, occurrence_start_at: 1 },
    { unique: true, partialFilterExpression: { invited_user: { $exists: true }, status: InviteStatuses.Pending } },
);
directInviteSchema.index(
    { invited_email: 1, calendar: 1, event: 1, occurrence_start_at: 1 },
    { unique: true, partialFilterExpression: { invited_email: { $exists: true }, status: InviteStatuses.Pending } },
);

const DirectInvite = Invite.discriminator(InviteTypes.DirectInvite, directInviteSchema);

const JoinLink = Invite.discriminator(InviteTypes.JoinLink, new Schema({
    expires_at: { type: Date, required: true },
}));

export default Invite;
export { DirectInvite, JoinLink };
