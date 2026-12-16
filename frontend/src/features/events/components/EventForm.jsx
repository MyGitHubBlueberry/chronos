import { useTranslation } from '../../../shared/i18n/useTranslation.js'
import FormError from '../../../shared/ui/FormError/FormError.jsx'
import Input from '../../../shared/ui/Input/Input.jsx'
import SegmentedControl from '../../../shared/ui/SegmentedControl/SegmentedControl.jsx'
import Textarea from '../../../shared/ui/Textarea/Textarea.jsx'
import {
  EVENT_TYPE_LABEL_KEYS,
  EVENT_TYPE_VALUES,
  EVENT_TYPES,
  RECURRENCE_SCOPE_LABEL_KEYS,
} from '../events.constants.js'
import {
  EDIT_SCOPE_HINT_KEYS,
  EVENT_DESCRIPTION_MAX_LENGTH,
  EVENT_FORM_FIELDS,
  EVENT_SCOPE_OPTIONS,
  EVENT_TITLE_MAX_LENGTH,
  REPEAT_NONE,
} from '../forms/eventForm.constants.js'
import InvitesSection from '../../calendarSettings/components/InvitesSection.jsx'
import EventAttendeesSection from './EventAttendeesSection.jsx'
import EventCategoryField from './EventCategoryField.jsx'
import EventColorField from './EventColorField.jsx'
import EventDateFields from './EventDateFields.jsx'
import EventRepeatField from './EventRepeatField.jsx'
import EventRepeatSummary from './EventRepeatSummary.jsx'
import EventScopeField from './EventScopeField.jsx'
import RemindersSection from './RemindersSection.jsx'
import StagedRemindersSection from './StagedRemindersSection.jsx'
import styles from './EventForm.module.css'

const EventForm = ({ form, formRef, titleRef, formErrorRef, categories }) => {
  const { t } = useTranslation('events')
  const { values, locks, isEdit, event, calendarId, canManageInvitees, canManageReminders, fieldError, setField } = form

  const formElement = (
    <form id={form.formId} ref={formRef} noValidate className={styles.form} onSubmit={form.handleSubmit}>
      <Input
        ref={titleRef}
        label={t('form.titleLabel')}
        name={EVENT_FORM_FIELDS.title}
        value={values.title}
        required
        maxLength={EVENT_TITLE_MAX_LENGTH}
        autoComplete="off"
        error={fieldError(EVENT_FORM_FIELDS.title)}
        onChange={(changeEvent) => setField(EVENT_FORM_FIELDS.title, changeEvent.target.value)}
      />
      {!isEdit && (
        <SegmentedControl
          legend={t('form.typeLegend')}
          name={EVENT_FORM_FIELDS.type}
          options={EVENT_TYPE_VALUES.map((type) => ({ value: type, label: t(EVENT_TYPE_LABEL_KEYS[type]) }))}
          value={values.type}
          onChange={form.setType}
        />
      )}
      {isEdit && form.isRecurring && (
        <EventScopeField
          legend={t('form.scopeLegend')}
          options={EVENT_SCOPE_OPTIONS.map((scope) => ({
            value: scope,
            label: t(RECURRENCE_SCOPE_LABEL_KEYS[scope]),
            hint: t(EDIT_SCOPE_HINT_KEYS[scope], { date: form.occurrenceDate }),
          }))}
          value={values.scope}
          onChange={form.setScope}
        />
      )}
      <EventDateFields
        values={values}
        fieldError={fieldError}
        showAllDay={form.showAllDay}
        lockedFields={locks.fields}
        allDayHint={locks.allDayHintKey && t(locks.allDayHintKey)}
        datesHint={locks.datesHintKey && t(locks.datesHintKey)}
        onChange={setField}
      />
      {isEdit ? (
        <EventRepeatSummary value={values.repeat} summary={form.repeat.summary} />
      ) : (
        <EventRepeatField repeat={form.repeat} values={values} fieldError={fieldError} onChange={setField} />
      )}
      {categories.length > 0 && (
        <EventCategoryField
          categories={categories}
          value={values.categoryId}
          error={fieldError(EVENT_FORM_FIELDS.categoryId)}
          onChange={(categoryId) => setField(EVENT_FORM_FIELDS.categoryId, categoryId)}
        />
      )}
      <EventColorField
        value={values.color}
        automaticColor={form.automaticColor}
        canUseAutomatic={form.canUseAutomaticColor}
        error={fieldError(EVENT_FORM_FIELDS.color)}
        onChange={(color) => setField(EVENT_FORM_FIELDS.color, color)}
      />
      <Textarea
        label={t('form.descriptionLabel')}
        name={EVENT_FORM_FIELDS.description}
        value={values.description}
        maxLength={EVENT_DESCRIPTION_MAX_LENGTH}
        error={fieldError(EVENT_FORM_FIELDS.description)}
        onChange={(changeEvent) => setField(EVENT_FORM_FIELDS.description, changeEvent.target.value)}
      />
      <div ref={formErrorRef} className={styles.formError}>
        <FormError>{form.formErrorKey && t(form.formErrorKey)}</FormError>
      </div>
    </form>
  )

  const showInvites = isEdit && event && canManageInvitees
  const showReminders = isEdit && event && canManageReminders && event.type !== EVENT_TYPES.reminder
  const showStagedReminders = !isEdit && values.type !== EVENT_TYPES.reminder

  if (!showInvites && !showReminders && !showStagedReminders) return formElement

  return (
    <>
      {formElement}
      {showInvites && (
        <>
          <EventAttendeesSection calendarId={calendarId} eventId={event.id} isRecurring={form.isRecurring} />
          <InvitesSection
            calendarId={calendarId}
            canInvite={canManageInvitees}
            eventId={event.id}
            eventTitle={event.title}
            isRecurring={form.isRecurring}
            occurrenceStart={event.occurrenceStart}
            occurrenceDay={event.start}
          />
        </>
      )}
      {showReminders && (
        <RemindersSection
          calendarId={calendarId}
          eventId={event.id}
          eventTitle={event.title}
          isRecurring={form.isRecurring}
          occurrenceStart={event.occurrenceStart}
        />
      )}
      {showStagedReminders && (
        <StagedRemindersSection
          reminders={form.stagedReminders}
          isRecurring={values.repeat !== REPEAT_NONE}
          eventTitle={values.title}
          onAdd={form.addStagedReminder}
          onRemove={form.removeStagedReminder}
        />
      )}
    </>
  )
}

export default EventForm
