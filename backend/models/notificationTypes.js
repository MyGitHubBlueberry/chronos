const NotificationTypes = Object.freeze({
    InviteReceived: 'invite_received',
    InviteAccepted: 'invite_accepted',
    InviteDeclined: 'invite_declined',
    InviteRevoked: 'invite_revoked',
    MemberJoined: 'member_joined',
    MemberRemoved: 'member_removed',
    PermissionsChanged: 'permissions_changed',
    CalendarArchived: 'calendar_archived',
    CalendarDeleted: 'calendar_deleted',
    EventCreated: 'event_created',
    EventUpdated: 'event_updated',
    EventCancelled: 'event_cancelled',
    ReminderDue: 'reminder_due',
    EventUpcoming: 'event_upcoming',
});

export default NotificationTypes;
