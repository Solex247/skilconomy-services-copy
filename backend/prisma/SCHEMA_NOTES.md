# Schema notes (draft for review)

28 models, 26 enums. Built from the PRD and the 28-issue task list. The separate
"Backend Implementation Specification" was not available, so field-level details are my assumptions.
Anything unsettled is JSON or a `PlatformSetting` so it can change without a migration.

## Create the database

```powershell
npm run prisma:generate
npx prisma migrate dev --create-only --name init   # writes the migration, does not apply it
# append the full contents of prisma/manual/constraints.sql to prisma/migrations/<timestamp>_init/migration.sql
npx prisma migrate dev                             # applies it
```
Then run `python scripts/check-schema.py` any time you edit the schema (offline sanity check), and `npx prisma validate`.

## Assumptions I made (please confirm or correct)
1. A STUDENT user is created (status INVITED) when an application is admitted, so the applicant can sign in and upload payment proof. `Application.userId` is set at that point.
2. One application per email per cohort (`@@unique([cohortId, email])`).
3. One Order per Application, one Payment per Order. A rejected proof lets the applicant upload a new `PaymentProof` row on the same Payment; history is kept.
4. `Application.status` holds the current state (including ENROLLED); `AdmissionDecision` is the append-only history.
5. Users are never hard-deleted (RESTRICT foreign keys). Deactivate with `SUSPENDED`.
6. Services have no checkout. Pricing is FIXED, STARTING_FROM or CONTACT_FOR_QUOTE, and price changes are logged in `service_price_history`.
7. `FileObject` is a 28th model (beyond the PRD's 27). Needed so payment proofs and resources use private storage with signed URLs (PRD section 10).
8. Seats are taken when enrollment is created (payment verified), not at admission. Open question below.

## Integrity enforced by the database (`prisma/manual/constraints.sql`)
Lowercase emails, capacity and `seatsTaken` bounds, no negative money, reasons required on rejections,
VERIFIED payments need verifier and time, Resource FILE/LINK payload, and an append-only `audit_logs`
(trigger blocks UPDATE, DELETE and TRUNCATE).

## Open product-owner questions (PRD section 21, not decided)
- Seat policy: reserve at admission, or only at enrollment? Should admitted-but-unpaid applicants expire (`Order.dueAt`)?
- Waitlist promotion: automatic (first in queue) or manual?
- Can a rejected payment proof be resubmitted, and how many times?
- Required application fields and eligibility rules per programme (`Programme.applicationSchema`).
- Bank transfer instructions text and payment deadline (`PlatformSetting`: `payment.bank_instructions`, `payment.deadline_days`).
- Is one person allowed in more than one programme or cohort at once?
- Content field lists for Labs entries, projects and insights (`Content.fields`).

## Relationship map
```
User ─< UserRole >─ Role ─< RolePermission >─ Permission
User ─< Session, OneTimeToken
ServiceCategory ─< Service ─< ServicePriceHistory
Service ─< Lead ─< Consultation
Programme ─< Cohort ─< Application ─1:1─ Order ─1:1─ Payment ─< PaymentProof >─1:1─ FileObject
Application ─< AdmissionDecision ; Application ─1:1─ WaitlistEntry
Application + Payment ─1:1─ Enrollment (unique: application, payment, user+cohort)
Programme/Cohort ─< Resource, Announcement
Content, PlatformSetting, AuditLog, Notification (outbox)
```

## Proposed roles and permissions (to seed)
| Role | Can do |
|---|---|
| SUPER_ADMIN | Everything, including staff invitations and role assignment |
| OPERATIONS_ADMIN | Manage staff (not super admins), settings, view audit log |
| ADMISSIONS_OFFICER | `applications:read/review`, `admissions:decide`, `cohorts:read`, waitlist |
| FINANCE_OFFICER | `payments:read/verify/reject`, `orders:read`, view proofs. **Only role that can verify payments** |
| CONTENT_MANAGER | `content:*`, `resources:*`, `announcements:*`, `programmes:write`, `cohorts:write` |
| SERVICE_MANAGER | `services:*`, `leads:*`, `consultations:*` |

Permission keys use `module:action`. Guards check permissions, never role names.

## Added: cohort_sessions (Dec 2026)
One row per scheduled class/live session of a cohort (`startsAt`, `endsAt`, `location`, `joinUrl`). `endsAt > startsAt` is a
CHECK in `prisma/manual/constraints.sql`. Shown to enrolled students only (join links are never public).
