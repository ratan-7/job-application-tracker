# Database Design

## 1. Overview

The Job Application Tracker uses PostgreSQL as its relational database and Prisma as its ORM.

The initial database design focuses on user management, application tracking, and application activity history.

## 2. Core Entities

| Entity             | Responsibility                          |
| ------------------ | --------------------------------------- |
| users              | User account management                 |
| applications       | Job and internship application records  |
| application_events | Application activity and status history |

## 3. Relationships

- One user can have multiple applications.
- One application can have multiple activity events.
- Every application belongs to exactly one user.
- Every application event belongs to exactly one application.

## 4. Design Decisions

- UUIDs are used as primary keys.
- Email addresses have a unique constraint.
- Enums restrict application statuses, employment types, and event types.
- TIMESTAMPTZ is used for timestamps.
- JSONB stores flexible event metadata.
- Application dates are stored separately from record creation timestamps.
- Updated timestamps are maintained by the application through Prisma.
- Application ownership must be validated for every protected operation.

## 5. Indexing Strategy

| Table              | Index                      | Purpose                              |
| ------------------ | -------------------------- | ------------------------------------ |
| applications       | user_id, applied_at        | Daily, weekly, and monthly analytics |
| applications       | user_id, status            | Status-based filtering               |
| application_events | application_id, created_at | Activity timeline retrieval          |

## 6. Deletion Strategy

Foreign key relationships use ON DELETE CASCADE.

Permanent user deletion removes associated applications and their activity events. Account deactivation does not delete records.

Deletion policies will be reviewed when additional modules are introduced.

## 7. Data Consistency

Application creation and its initial activity event must be stored within a single database transaction.

Application status updates and their corresponding history events must also be executed atomically.

## 8. Schema Management

Prisma migrations will manage database schema changes.

The DBML design is maintained in `docs/database.dbml`.

## 9. Future Extensions

- Connected email accounts
- Cold email history
- Follow-up reminders
- Interview management
- Document management
- Email templates
- Notifications

These entities will be designed and introduced incrementally.
