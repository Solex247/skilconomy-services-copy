# Skilconomy Backend

NestJS 12 · Prisma 7 · PostgreSQL · Node 26 LTS · ESM · Vitest

## Why these versions (checked 17 Nov 2026)

| Piece | Version | Status |
|---|---|---|
| Node.js | **26.x** (LTS) | Active LTS, security support until Apr 2029. Node 24 is the fallback (`>=24.15` is the minimum). |
| NestJS | **12.x** | Current line. v11 is out of active support. |
| Prisma | **7.x** | Actively supported. Prisma 6 security support ends 19 Nov 2026. Prisma 8 is still a release candidate, so do not install it yet. |
| PostgreSQL | **17** | Use the same major version on Supabase (check the project's Postgres version). |
| TypeScript | **6.x** | Required by `@nestjs/schematics` 12. |
| Tests | **Vitest** | Default for NestJS 12 ESM projects. |

## 1. One-time Windows setup

Install these (PowerShell, or use the installers from their websites):

```powershell
winget install OpenJS.NodeJS.LTS
winget install Docker.DockerDesktop      # enable WSL2 when asked, then restart
winget install Git.Git
```

Open a **new** PowerShell and check `node -v` (must print `v26.x`; at minimum `v24.15`) and `docker --version`.

## 2. Install dependencies

Run these from this folder. Installing without version numbers lets npm pick the **latest stable patch**, and the `@12` / `@7` pins stop it from jumping to a different major version. `package-lock.json` then freezes the result.

```powershell
npm install @nestjs/common@12 @nestjs/core@12 @nestjs/platform-express@12 express@5 @nestjs/config@12 @nestjs/swagger@12 @nestjs/throttler @nestjs/jwt class-validator class-transformer cookie-parser helmet reflect-metadata rxjs prisma@7 @prisma/client@7 @prisma/adapter-pg@7 argon2

npm install -D @nestjs/cli@12 @nestjs/schematics@12 @nestjs/testing@12 typescript@6 @types/node @types/express@5 @types/cookie-parser @types/supertest supertest vitest unplugin-swc @swc/core @vitest/coverage-v8

npm audit
```

- `npm audit` should report **0 vulnerabilities**. If it does not, send me the output.
- If npm prints `ERESOLVE` (a peer-dependency conflict), most likely for `@nestjs/throttler`, **send me the message**. Do not use `--force` or `--legacy-peer-deps`.
- **Commit `package-lock.json`.** The Dockerfile uses `npm ci`, which needs it.

## 3. Run it locally

```powershell
Copy-Item .env.example .env
npm run db:up               # Postgres 17 in Docker on localhost:5442
npm run prisma:generate     # creates src/generated/prisma (git-ignored)
npm run start:dev
```

- API: http://localhost:4000/api/v1/health/ready
- Swagger UI: http://localhost:4000/api/docs (JSON: `/api/docs-json`)

## 3b. Database tables, roles and the first admin

```powershell
npx prisma validate
npx prisma migrate dev --create-only --name init
# append prisma/manual/constraints.sql to prisma/migrations/<timestamp>_init/migration.sql
npx prisma migrate dev
npm run seed        # roles, permissions and the super admin from SEED_ADMIN_* in .env
```

Generate a real `JWT_ACCESS_SECRET` for `.env`:
`node -p "require('crypto').randomBytes(48).toString('base64url')"`

Try it in Swagger (`/api/docs`): `POST /auth/login` with the seeded admin, then `GET /auth/me`.

## 4. Tests

```powershell
npm test                    # unit tests, no database needed (run prisma:generate first)

Copy-Item .env.test.example .env.test
npm run db:test:up          # throwaway test Postgres on localhost:5443
npm run db:test:migrate     # the test DB also needs prisma/manual/constraints.sql applied (it is part of the init migration)
npm run test:e2e            # integration + e2e against the test database
```

## 5. Check the production Docker image locally

```powershell
docker compose --profile app up --build
```

This builds the real `Dockerfile` and runs it against the local database. It runs migrations on start and serves the API at http://localhost:4000.

## 6. Deploy to Render (later)

- New **Web Service** → *Docker* runtime, pointing at the `backend` folder of the repo.
- Environment variables: copy everything from `.env.example`, then change:
  - `NODE_ENV=production`
  - `DATABASE_URL`: Supabase **transaction pooler** connection string (port 6543)
  - `DIRECT_URL`: Supabase **session pooler** connection string (port 5432), used by migrations
  - If the app logs `self-signed certificate in certificate chain`: set `DATABASE_SSL_CA` (preferred) or `DATABASE_SSL_VERIFY=false` (staging)
  - Full walkthrough: `docs/SUPABASE_SETUP.md`
  - `CORS_ORIGINS`: the real frontend origins
  - `SWAGGER_ENABLED=false` (or protect the docs)
  - `RUN_MIGRATIONS=true`
- Health check path: `/api/v1/health/live`.

## Response format

```jsonc
// success
{ "success": true, "data": { }, "meta": { "requestId": "…", "timestamp": "…", "pagination": { } } }
// error
{ "success": false, "error": { "code": "VALIDATION_ERROR", "message": "…", "details": [ ] }, "meta": { "requestId": "…", "timestamp": "…", "path": "/api/v1/…" } }
```

Validation failures return `422`. Every error has a stable `error.code` that the frontend can switch on.

## Authentication summary (for the frontend team)

- `POST /api/v1/auth/login` sets cookies `sk_access` (HttpOnly, 15 min), `sk_refresh` (HttpOnly, path `/api/v1/auth`, 7 days, rotated on every use) and `sk_csrf` (readable).
- Fetch with `credentials: 'include'`. For every POST/PUT/PATCH/DELETE send header `X-CSRF-Token` with the value of the `sk_csrf` cookie.
- On a 401 `UNAUTHENTICATED`, call `POST /auth/refresh` once, then retry; if that fails, send the user to sign in.
- Frontends and API must share a registrable domain in production (`*.skilconomy.com`, `COOKIE_DOMAIN=.skilconomy.com`). Cookies will not work between `vercel.app` and `onrender.com` hostnames, so attach the custom domains before testing login on staging.
- Staff are invited (`POST /staff/invitations`); there is no public staff sign-up.

## Services and leads API (summary)

Public (no login, rate limited, cacheable GETs):
- `GET /api/v1/services/categories`, `GET /api/v1/services`, `GET /api/v1/services/:slug`
- `POST /api/v1/services/enquiries`, `POST /api/v1/consultations` (CRM lead + staff alert; hidden `website` field is a spam trap, keep it empty)

Staff (cookie login + permissions): `GET /leads`, `GET /leads/:id`, `PATCH /leads/:id`, `PATCH /consultations/:id`.

Staff alert recipients are the platform setting `leads.notification_emails` (a JSON array of e-mail addresses).
Set `SEED_SAMPLE_DATA=true` before `npm run seed` to add example services in development.
On Render, `RUN_SEED=true` runs the same idempotent seed on every start (staging: also `SEED_SAMPLE_DATA=true`; production: `false`).

## Training API (summary)

Public: `GET /api/v1/training/programmes`, `GET /api/v1/training/programmes/:slug` (cohorts with `admissionStatus` OPEN / WAITLIST / CLOSED and the application form definition), `POST /api/v1/training/applications`, `POST /api/v1/training/applications/status`.
Staff: `GET /api/v1/applications`, `GET /api/v1/applications/:id` (permission `applications:read`).
Admissions alerts go to the platform setting `applications.notification_emails` (JSON array of e-mail addresses).

## Admissions (staff)

| Endpoint | Permission | What it does |
| --- | --- | --- |
| `POST /api/v1/applications/:id/review` | `applications:review` | SUBMITTED to UNDER_REVIEW (repeat is harmless) |
| `POST /api/v1/applications/:id/decision` | `admissions:decide` | `{ "decision": "ADMIT" \| "REJECT" \| "WAITLIST", "reason"? }` |

- **ADMIT** creates (or reuses) the STUDENT account, an `Order` (`ORD-<year>-XXXXXX`, cohort fee or programme fee) with a
  `Payment` awaiting proof, a 72 h invitation token, and queues the `ADMISSION_DECISION` e-mail (order reference, amount,
  due date, bank instructions, set-password link). Seats are only taken at enrolment.
- **REJECT** needs a `reason`. It is stored for staff and never e-mailed.
- A decision is final: a second one returns `409 INVALID_APPLICATION_STATE`; a full cohort returns `409 COHORT_FULL`;
  a staff e-mail returns `409 EMAIL_BELONGS_TO_STAFF`. Concurrent decisions are safe (compare-and-swap on the status).
- Bank details and the deadline come from platform settings (see **Payments** below), never from code or seed files.

## Payments (bank transfer)

Product decisions (CTO, Dec 2026): admitted-but-unpaid applicants **do not reserve a seat** (seats are taken only when Finance
verifies payment and the enrolment is created, so a full cohort can still return `COHORT_FULL`); unpaid offers **expire** at
`Order.dueAt`; waitlist promotion is **manual**; a rejected proof **can be resubmitted** (max 3 proofs per order) while the order is open.

Set these once per environment (Supabase SQL Editor). Do not commit real bank details.

```sql
INSERT INTO platform_settings (key, value, "updatedAt") VALUES
  ('payment.bank_details', '{"bankName":"...","accountName":"...","accountNumber":"...","sortCode":null}', now()),
  ('payment.deadline_days', '7', now()),                                  -- optional, default 7
  ('payments.notification_emails', '["finance@skilconomy.com"]', now());  -- who is told a proof arrived
```

| Endpoint | Who | What it does |
| --- | --- | --- |
| `GET /api/v1/me/orders` | student | Orders with amount, deadline, bank details (while unpaid), payment status, proof history, `canSubmitProof` |
| `POST /api/v1/me/orders/:reference/proof` | student | Multipart `file` (JPEG/PNG/PDF, max 5 MB) + optional `payerName`, `transferReference`, `transferDate`, `note`. Moves the payment to `PROOF_SUBMITTED`; it never marks it paid |
| `GET /api/v1/payments` | `payments:read` | Finance queue, oldest first; filter `status`, `cohortId`, `q` |
| `GET /api/v1/payments/:id` | `payments:read` | Payment detail with proof history |
| `GET /api/v1/payments/proofs/:proofId/file` | `payments:read` | Streams the private proof file; every view is audited |

| `POST /api/v1/payments/:id/verify` | `payments:verify` | Confirms the payment **and enrols the student** in one transaction (see below) |
| `POST /api/v1/payments/:id/reject` | `payments:reject` | `{ "reason" }` (required, shown to the student); the student may upload a new proof |
| `POST /api/v1/orders/:id/extend` | `admissions:decide` | `{ "days": 1-30, "reason" }`: new deadline, or reopen an expired offer |

**Verify** runs as one transaction: payment `VERIFIED`, proof `ACCEPTED`, order `PAID`, one seat taken
(`UPDATE ... WHERE seatsTaken < capacity`, backed by a CHECK), `Enrollment` created, application `ENROLLED`,
`ENROLLMENT_CONFIRMED` e-mail queued (with a fresh set-password link if the student never activated the account).
If the cohort filled up meanwhile it returns `409 COHORT_FULL` and changes nothing, so the payment stays in the Finance queue
for Admissions to move the student or refund. Other conflicts: `409 INVALID_PAYMENT_STATE` (already reviewed),
`409 ORDER_NOT_PAYABLE`, `409 INVALID_APPLICATION_STATE` (e.g. the applicant withdrew).

Notes
- The order `reference` (e.g. `ORD-2027-K7M2QX`) is what the student writes as the transfer narration.
- Proof files are checked by their first bytes, not by file name or Content-Type, and are never publicly addressable.
- Order expiry is applied whenever an order is read or a proof is uploaded; orders with a proof waiting for Finance never expire.
- New env vars: `STORAGE_DRIVER=local`, `STORAGE_LOCAL_DIR=./storage`. **The local driver is for development and tests only.**
  Render's disk is wiped on every deploy, so an S3-compatible driver must be added before real proofs are uploaded on staging/production.

## Student dashboard

All routes are for signed-in students (`STUDENT`); staff get 403.

| Endpoint | What it returns |
| --- | --- |
| `GET /api/v1/me/dashboard` | `enrollments[]` (programme, cohort, schedule, payment status), `pendingPayments[]`, 5 newest `announcements`, `resourceCount` |
| `GET /api/v1/me/resources` | Published resources for my programme (all cohorts, or my cohort) |
| `GET /api/v1/me/resources/:id/file` | Private download of a FILE resource (attachment, `no-store`); 404 if it is not mine |
| `GET /api/v1/me/announcements` | Paginated, newest first: for everyone, my programme or my cohort; drafts, expired and scheduled ones are hidden |

- `enrollments` is empty until Finance verifies payment. An admitted student sees `pendingPayments` and should be sent to `GET /me/orders`.
- Access to resources and announcements needs an `ACTIVE` or `COMPLETED` enrolment; `WITHDRAWN`/`CANCELLED` loses it.
- `GET /api/v1/me/schedule` lists every session of my cohort(s) in date order with join links and `isPast`;
  the dashboard card carries `schedule.nextSession`.
- Staff manage all of this through the API below (AdminJS can sit on top later).

## Staff: schedule, resources and announcements

| Endpoint | Permission | What it does |
| --- | --- | --- |
| `GET/POST /api/v1/cohorts/:cohortId/sessions` | `cohorts:write` | List / add a class or live session (`title`, `startsAt`, `endsAt`, `location?`, `joinUrl?` https) |
| `PATCH/DELETE /api/v1/sessions/:id` | `cohorts:write` | Edit (null clears optional fields) / remove |
| `GET /api/v1/resources` | `resources:write` | List incl. drafts; filter `programmeId`, `cohortId`, `status`, `q` |
| `POST /api/v1/resources` | `resources:write` | Multipart: `kind=FILE` + `file`, or `kind=LINK` + `linkUrl`; `programmeId`, optional `cohortId`, `title`, `status` (DRAFT default) |
| `PATCH/DELETE /api/v1/resources/:id` | `resources:write` | Edit, publish/unpublish/archive / delete with its file |
| `GET /api/v1/resources/:id/file` | `resources:write` | Download to check an upload |
| `GET/POST /api/v1/announcements` | `announcements:write` | List / write. Audience: nobody set = every enrolled student, `programmeId`, or `cohortId`. `status`, `publishAt` (schedule), `expiresAt` |
| `PATCH/DELETE /api/v1/announcements/:id` | `announcements:write` | Edit, change audience, publish/unpublish / delete |

- Files: PDF, PNG, JPEG, DOCX, PPTX, XLSX, ZIP up to 25 MB, checked by content. **Use a LINK for videos** (YouTube, Vimeo, Drive).
- Students see a resource or announcement only when it is `PUBLISHED`, live, and matches their programme/cohort.
- Roles: Content Manager and Operations Admin have these permissions.
- Every change is audited. The local storage driver has the same Render caveat as payment proofs.

## E-mail (outbox worker + Resend)

Business code never sends e-mail directly. It writes a row to `notifications` (the outbox) inside the same database
transaction as the change, and a background worker (`src/mail/outbox.worker.ts`) delivers it.

- **Local development:** `MAIL_DRIVER=console` prints each e-mail (including set-password links) in the `start:dev` terminal.
- **Staging/production:** `MAIL_DRIVER=resend`, `RESEND_API_KEY`, `MAIL_FROM`, optional `MAIL_REPLY_TO`. Set these as Render
  environment variables. The API key is a secret: never commit it. The console driver is refused when `NODE_ENV=production`.
- **Resend setup:** create an account, add and verify the sending domain (add the SPF and DKIM DNS records Resend shows; the CTO controls DNS),
  create an API key with "sending access", and use a `MAIL_FROM` on the verified domain.
- **Staging safety:** set `MAIL_REDIRECT_TO=you@yourdomain.com` and every e-mail goes to that address with the intended
  recipient in the subject, so test data never e-mails real people. Leave it empty in production.
- **Limits:** the free Resend plan allows 100 e-mails/day (3,000/month). Move to Pro before the January admissions push.
  When Resend answers 429 the worker backs off and retries; nothing is lost.
- **Reliability:** rows are claimed with `FOR UPDATE SKIP LOCKED` (safe with several instances); a crashed worker's lock expires after
  5 minutes; the notification id is sent as Resend's `Idempotency-Key` so a retry cannot double-send. Temporary errors retry at
  1 min, 5 min, 30 min, 2 h and 6 h, then the row becomes `DEAD`. Unusable payloads and permanent provider errors go `DEAD` at once.
- **Handling DEAD e-mails:** find them with `SELECT id, type, "recipientEmail", "lastError" FROM notifications WHERE status = 'DEAD';`.
  After fixing the cause, requeue: `UPDATE notifications SET status='PENDING', attempts=0, "nextAttemptAt"=now(), "lastError"=NULL WHERE id='<id>';`
- `MAIL_WORKER_ENABLED=false` turns the worker off (it is always off when `NODE_ENV=test`).

## Activation and reset links

Accounts are never self-registered: a student is admitted (or staff invited) and receives an e-mail with a **set-your-password link**. The link
lifetime is `INVITATION_TTL_MINUTES` (default 4320 = 72 h) and the password-reset lifetime is `PASSWORD_RESET_TTL_MINUTES` (default 60).
An account that was never activated can use **forgot password** to get a fresh activation link (older links stop working); the endpoint
answers identically whether or not the e-mail exists. There is deliberately no switch to skip activation: sending is controlled by the e-mail
settings instead (`MAIL_DRIVER=console` prints links in the log locally; `MAIL_REDIRECT_TO` sends everything to one address on staging).

## File storage (Supabase Storage, or any S3-compatible service)

Payment proofs and course files go through `StorageService`. `STORAGE_DRIVER=local` (development/tests) writes to `./storage`;
**it is refused when `NODE_ENV=production`** because Render's disk is wiped on every deploy. Staging and production use `STORAGE_DRIVER=s3`.

Setup with Supabase Storage (see `docs/SUPABASE_SETUP.md` for the click-by-click version; Cloudflare R2 works too by changing the endpoint and region):
1. Supabase → Storage → create a **private** bucket (e.g. `skilconomy-staging`, one per environment). Do not make it public.
2. Storage → Settings → enable the **S3 connection** and create an access key. Copy the Access Key ID and Secret (shown once).
3. Set on Render: `STORAGE_DRIVER=s3`, `S3_ENDPOINT=https://<project-ref>.storage.supabase.co/storage/v1/s3`, `S3_REGION=<project region>`, `S3_BUCKET`, `S3_ACCESS_KEY_ID`, `S3_SECRET_ACCESS_KEY`. The secret is never committed.
4. Files are never public: the API streams them to authenticated users only.

New dependency: `npm install @aws-sdk/client-s3` (the official AWS SDK v3; actively maintained). Any S3-compatible service works by changing the endpoint.

## Error monitoring (Sentry)

Off unless `SENTRY_DSN` is set. When on, the API reports **server errors only** (5xx responses, crashes, and e-mails that ran out of retries).
It never sends request bodies, cookies, tokens, query strings or user details (`src/monitoring/sentry.ts` strips them).

- Create a Sentry project (platform: Node.js), copy its DSN into the Render variable `SENTRY_DSN`, and set `SENTRY_ENVIRONMENT=staging` (or `production`).
- Releases are tied to Render's `RENDER_GIT_COMMIT` automatically.
- Every error response carries a `requestId`; when a user reports a problem, search Sentry for the tag `requestId:<id>`.
- Free Developer plan: 1 user, 5,000 errors, 30-day retention, e-mail alerts. In Sentry, add an alert rule to e-mail you on new issues.
- Expected 4xx errors (validation, 401, 403, 404, 409) are deliberately not sent.
- Dependency: `npm install @sentry/node`.

## Staff: managing services, programmes and cohorts

All under `/api/v1/staff/...` (staff sign-in, CSRF header on writes, every change audited). Full detail in Swagger (`/api/docs`).

| Area | Endpoints | Permission |
|---|---|---|
| Service categories | `GET/POST /staff/service-categories`, `PATCH/DELETE /staff/service-categories/:id` | `services:read` / `services:write` |
| Services | `GET/POST /staff/services`, `GET/PATCH /staff/services/:id`, `GET /staff/services/:id/price-history` | `services:read` / `services:write` |
| Programmes | `GET/POST /staff/programmes`, `GET/PATCH /staff/programmes/:id` | `programmes:write` |
| Cohorts | `GET/POST /staff/cohorts`, `GET/PATCH/DELETE /staff/cohorts/:id` | `cohorts:write` |

Rules worth knowing:
- Money is sent as a string (`"150000.00"`), never a number. Services priced `FIXED` or `STARTING_FROM` need a price; `CONTACT_FOR_QUOTE` must not have one. Every price or model change is recorded in the price history (with an optional `priceChangeReason`).
- New services and programmes are drafts. Set `status` to `PUBLISHED` to show them on the website, `ARCHIVED` to hide them. Nothing is hard-deleted except empty categories and unused cohorts.
- A programme's fee change applies to new orders only; existing orders keep their amount. A cohort can override the fee (`feeAmount`; `null` removes the override).
- A cohort can only be set to `OPEN` when its programme is published. `COMPLETED` and `CANCELLED` are final. Capacity can never be set below the seats already taken.
- The application form is data: `applicationSchema` = `{ "fields": [{ "key", "label", "type", "required?", "options?", "maxLength?", "min?", "max?" }] }` with types `text`, `textarea`, `select`, `number`, `boolean`, `email`, `phone`. It is validated on save.

Launching the January 2027 cohort: create and publish the programme, create the cohort (`code` `2027-JAN`, capacity, dates, optional application window), then `PATCH` it to `status: "OPEN"`.

### Visitor and student e-mails added later
- `LEAD_RECEIVED`: confirmation to a visitor who sent a service request or consultation request. Limited to **one per address per day** (the dedupe key contains the date), so the public form cannot be used to flood an inbox or use up the Resend daily quota.
- `ORDER_EXTENDED`: sent to the student when Admissions extends a deadline or reopens an expired offer, with the new deadline and a sign-in (or set-password) link.
- Both need a database migration (`20261206210000_notification_types`): `npm run prisma:generate`, then `npm run prisma:deploy` (dev database) and `npm run db:test:migrate` (test database).

## Labs, content and media

**Model.** Labs content lives in the existing `contents` table. The six states from the website flow are split into three independent things:

| Idea | Values | Where |
|---|---|---|
| Visibility | `DRAFT` (private), `PUBLISHED` (public), `ARCHIVED` (hidden) | `status` |
| Project stage | `COMING_SOON`, `IN_RESEARCH`, `LIVE`, `COMPLETED` | `fields.stage` (projects) |
| Insight kind | `ARTICLE`, `RESEARCH_NOTE`, `MEDIA_COVERAGE` | `fields.kind` (insights) |

Types: `PROJECT`, `INSIGHT`, `PAGE` (`LABS_ENTRY` is unused). `fields` is validated per type on save and unknown keys are dropped:
- Project: `{ stage, tags?, links?: [{label, url (https)}], highlights? }`
- Insight: `{ kind, tags?, projectSlug?, readingMinutes?, source?: {name, url (https)} }` (`source` is required for `MEDIA_COVERAGE`; `projectSlug` must match an existing project)

Bodies are Markdown; HTML tags and `javascript:`/`data:` link targets are removed on save. The frontend must still render Markdown with raw HTML switched off.

**Public API** (only `PUBLISHED`; drafts and archived items return 404): `GET /labs/projects` (`stage`, `tag`), `GET /labs/projects/:slug` (with related insights and media coverage), `GET /labs/insights` (`kind`, `tag`, `project`), `GET /labs/insights/:slug`, `GET /content/pages/:slug`, `GET /media/:id`.

**Staff API** (`content:write` / `files:write`): `GET/POST /staff/content`, `GET/PATCH /staff/content/:id`, `POST/GET /staff/media`.
Upload a JPEG, PNG or WebP (max 5 MB, checked by signature, with `altText`), then send the returned `id` as `coverImageId`. Images stay in the private bucket and are streamed by `GET /media/:id` (cacheable for a day, with `Cross-Origin-Resource-Policy: cross-site` so the other subdomains can show them).

A project's slug cannot change while insights point to it (409 `PROJECT_REFERENCED`). Services and programmes already have an optional image column; wiring them to this upload is a small follow-up.
