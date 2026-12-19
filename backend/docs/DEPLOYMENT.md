# Deploying the API (Render + Neon + R2)

Order of work for a new environment:

1. **Neon:** create a project/database. Copy the *pooled* connection string into `DATABASE_URL` and the *direct* one into `DIRECT_URL`
   (check Neon's current Prisma guide for the query parameters the pooled URL needs).
2. **R2:** create a private bucket and an Object Read & Write token (see backend README, "File storage").
3. **Resend:** verify `skilconomy.com` (SPF/DKIM records added by whoever manages DNS), create an API key.
4. **Render:** New → Blueprint → select this repo (`render.yaml`). Fill in the secrets it asks for. Migrations run automatically on start.
5. **Migrations and seed run on every start** (`RUN_MIGRATIONS=true`, `RUN_SEED=true`). Both are idempotent: the seed syncs roles and
   permissions, creates the first super admin only if that e-mail does not exist yet (a password is never overwritten), and adds the sample
   catalogue and programme only while those tables are empty. With `SEED_SAMPLE_DATA=true` (staging) the frontend team gets demo data.
   After the first sign-in, change the admin password in the app and delete `SEED_ADMIN_PASSWORD` from Render.
   **Production:** `SEED_SAMPLE_DATA=false`. The seed also refuses sample data when `MAIL_REDIRECT_TO` is empty.
6. **Payment settings:** insert `payment.bank_details`, `payment.deadline_days` and `payments.notification_emails` into `platform_settings` (SQL in backend README).
7. **DNS:** point `api.skilconomy.com` at the Render service (Render shows the CNAME target); Render issues the TLS certificate.
8. **Check:** `GET /api/v1/health/ready` returns ok; `/api/docs` loads (staging); sign in from the frontend and confirm the cookies are set for `.skilconomy.com`.

Staging checklist: `MAIL_REDIRECT_TO` set, a separate database and bucket from production, Swagger on.
Production checklist: `MAIL_REDIRECT_TO` empty, `SWAGGER_ENABLED=false`, Neon backups enabled, Sentry connected, branch protection on `main`.

Rollback: Render → Deploys → redeploy a previous successful deploy. Migrations are forward-only, so make schema changes backwards compatible
(add columns/tables first, remove them in a later release).
