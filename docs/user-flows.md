# User Flow Design

Version: 1.0

## UF-01: Authentication

1. User opens the website.
2. User selects login or registration.
3. User authenticates successfully.
4. System establishes a secure session.
5. User is redirected to the dashboard.

Failure:

- Display authentication errors.
- Allow the user to retry.

## UF-02: Dashboard

1. User opens the dashboard.
2. System retrieves application statistics.
3. System retrieves recent activities.
4. System displays upcoming follow-ups.
5. User navigates to the required module.

## UF-03: Create Application

1. User selects Add Application.
2. User enters company name and job role.
3. User optionally enters additional details.
4. System validates the input.
5. System checks for possible duplicates.
6. User confirms if a duplicate warning appears.
7. System saves the application and initial activity.
8. System refreshes the application list and dashboard.

Failure:

- Display validation errors.
- Allow duplicate confirmation to be cancelled.
- Roll back incomplete database operations.

## UF-04: Update Application

1. User opens an existing application.
2. System displays details and activity history.
3. User edits details or changes the status.
4. System validates the changes.
5. System saves the changes.
6. System records relevant activity events.
7. System refreshes application statistics.

## UF-05: Connect Gmail

1. User opens connected account settings.
2. User selects Connect Gmail.
3. User is redirected to Google authorization.
4. User reviews and grants required permissions.
5. Backend validates the authorization response.
6. Backend securely stores authorized credentials.
7. System displays the connection status.

Failure:

- Display authorization errors.
- Keep manual application tracking available.

## UF-06: Send Cold Email

1. User opens the email composer.
2. System verifies Gmail connection.
3. User enters recipient, subject, and message.
4. User optionally selects a template and resume.
5. User optionally links an application.
6. User reviews the email.
7. User explicitly initiates sending.
8. System records the send operation.
9. Backend communicates with Gmail API.
10. System records the resulting operation status.
11. System updates email history and statistics.

Failure:

- Display known failures.
- Mark uncertain send outcomes as UNKNOWN.
- Do not blindly retry uncertain operations.

## UF-07: Follow-up Management

1. User opens an application or outreach record.
2. User creates a follow-up reminder.
3. User selects a follow-up date.
4. System stores the reminder.
5. Dashboard displays upcoming and overdue reminders.
6. User completes, reschedules, or cancels the reminder.

## UF-08: Interview Management

1. User opens an application.
2. User creates an interview round.
3. User enters interview details.
4. System saves the interview.
5. User records questions, feedback, and outcome.
6. User updates application status when appropriate.
7. System preserves interview history.

## UF-09: Calendar and Analytics

1. User opens calendar or analytics.
2. User selects a date or date range.
3. System retrieves authorized records.
4. System calculates relevant statistics.
5. System displays results.
6. User optionally opens individual applications.

## UF-10: Document Management

1. User opens the documents module.
2. User selects a document to upload.
3. System validates file type and size.
4. System stores the document privately.
5. User associates the document with an application
   or email when required.

## UF-11: Data Export

1. User opens settings.
2. User selects data export.
3. System retrieves the user's authorized records.
4. System generates the export file.
5. User downloads the file.

## UF-12: Application Deletion

1. User selects an application.
2. User requests deletion.
3. System asks for confirmation.
4. User confirms deletion.
5. System handles related records according to policy.
6. System refreshes application statistics.
