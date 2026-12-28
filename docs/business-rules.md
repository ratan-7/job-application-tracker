# Business Rules

Version: 1.0

## BR-01: Data Ownership

- Every application belongs to a user.
- Users can only access and modify their own records.
- Ownership must be verified by the backend.
- Client-provided user IDs must not be trusted.

## BR-02: Application Creation

- Company name and job role are required.
- Application date is required and defaults to today.
- Application source is optional.
- Additional information can be added later.
- Every application must have a unique identifier.

## BR-03: Duplicate Detection

- Check existing applications for the same user,
  company, and job role.
- Normalize company and role names before comparison.
- Display a warning when a possible duplicate exists.
- Allow users to confirm legitimate separate openings.
- Do not automatically reject possible duplicates.

## BR-04: Application Counting

- Each distinct application counts as one application.
- Editing an application must not increase its count.
- Status changes must not increase application count.
- Emails linked to existing applications must not
  create duplicate application records.
- Deleted applications are excluded from active counts.

## BR-05: Date and Time Management

- Application date and record creation time are separate.
- Users can record previously submitted applications.
- Store system timestamps in UTC.
- Calculate daily statistics using the user's timezone.
- Application counts use the application date.

## BR-06: Application Status

Supported statuses:

- APPLIED
- RESPONSE_RECEIVED
- SHORTLISTED
- INTERVIEW
- OFFER_RECEIVED
- ACCEPTED
- REJECTED
- WITHDRAWN

Rules:

- Default status is APPLIED.
- Intermediate stages may be skipped.
- Users can correct an incorrect status.
- Every status change must create a history record.
- Status and history updates must be consistent.

## BR-07: Activity Timeline

- Important application actions create activity records.
- Each activity includes its type and timestamp.
- Previous status history must be preserved.
- Activities must be associated with their owner.
- History must respect user data deletion requirements.

## BR-08: Cold Email Management

- Gmail authorization is required before sending.
- Users must review and explicitly initiate email sending.
- Recipient, subject, and message body are required.
- Emails may be linked to an existing application.
- Standalone cold emails are also supported.
- Sending an email does not automatically create
  an application record.

## BR-09: Email Operation Status

Supported statuses:

- DRAFT
- PENDING
- SENDING
- SENT
- FAILED
- UNKNOWN

Rules:

- SENT means the provider accepted the send request.
- SENT does not guarantee recipient delivery.
- Failed operations must not count as sent emails.
- Uncertain send results must be marked UNKNOWN.
- Unknown operations must not be blindly retried.
- Duplicate send requests must be handled safely.

## BR-10: Follow-up Management

- Follow-ups belong to a user and may be linked
  to an application or outreach record.
- Each follow-up has a scheduled date.
- Follow-ups can be completed or cancelled.
- Incomplete past-due follow-ups are overdue.
- Reminders must not automatically send recruiter emails.

## BR-11: Interview Management

- An application can have multiple interview rounds.
- Each interview can store its date, type, and outcome.
- Users can record questions and feedback.
- Interview history must be preserved.

## BR-12: Document Management

- Documents must belong to their uploader.
- Documents must not be publicly accessible by default.
- Multiple resume versions are supported.
- Applications may reference a specific resume version.
- Updating a resume must not alter historical references.
- File types and sizes must be validated.

## BR-13: Analytics

- Analytics must only include the current user's data.
- Applications and email activities are counted separately.
- Multiple replies to one application count as one
  responding application in response-rate calculations.
- Response rate is calculated as:

  Responding applications / Total applications \* 100

- Return zero when the denominator is zero.
- Date filters must be applied consistently.

## BR-14: Data Deletion and Export

- Users can export their application records.
- Users can delete their own applications.
- Related records must be handled consistently.
- Account deletion must remove associated personal data
  according to the defined retention policy.
- Gmail credentials must be removed on disconnection.

## BR-15: External Service Failure

- Gmail failure must not disable application tracking.
- Optional infrastructure failure must be handled safely.
- Errors must not expose credentials or sensitive data.
- Retry operations only when safe to do so.
