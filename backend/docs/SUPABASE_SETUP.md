# Supabase setup (database + file storage)

One Supabase project per environment: `skilconomy-staging` now, `skilconomy-production` later (separate project, password and keys).
We use Supabase only as **Postgres** and **S3-compatible storage**. Our own API does authentication, so ignore Supabase Auth and its
anon/service keys. Never paste any of the values below into chat, Git or a ticket.

## 1. Create the project
1. supabase.com → sign in with the team account → **New project**.
2. Name `skilconomy-staging`. Region: the one closest to Render (Frankfurt if Render is in Frankfurt). The region cannot be changed later.
3. Set a long **database password** and save it in your password manager. Special characters in it must be URL-encoded in the connection strings
   (`@` becomes `%40`, `#` becomes `%23`). A long alphanumeric password avoids the problem.

## 2. Database connection strings
Project → **Connect** (top bar) → **Connection string** → pick the **Pooler** tabs, not "Direct connection" (it is IPv6-only on the free plan and
Render cannot reach it).

| Render variable | Which string | Port |
|---|---|---|
| `DATABASE_URL` | **Transaction pooler** | 6543 |
| `DIRECT_URL` | **Session pooler** | 5432 |

Replace `[YOUR-PASSWORD]` in each. The host looks like `aws-0-<region>.pooler.supabase.com` and the user like `postgres.<project-ref>`.
Make sure the strings end with `?sslmode=require` (add it if missing). Do not add `schema=public`.

## 3. TLS note (read if the first deploy fails with a certificate error)
Supabase's certificate is signed by its own CA, which Node does not trust. If the Render logs show `self-signed certificate in certificate chain`:
- **Preferred:** Project → **Database → Settings → SSL Configuration** → download the certificate. Open it in a text editor, copy everything, and set
  Render `DATABASE_SSL_CA` to that text (newlines may be pasted as `\n`). This encrypts **and** verifies.
- **Staging fallback:** set `DATABASE_SSL_VERIFY=false`. Encrypted but unverified. Do not use it in production.
- If the **migration** step (not the app) fails with a certificate error, append `&sslaccept=accept_invalid_certs` to `DIRECT_URL` only.

## 4. Storage bucket and S3 keys
1. **Storage** → **New bucket** → name `skilconomy-staging` → leave **Public bucket OFF** → create.
2. **Storage → Settings** (S3 connection) → enable the S3 connection. Note the **endpoint** and **region** shown there
   (endpoint looks like `https://<project-ref>.storage.supabase.co/storage/v1/s3`).
3. **New access key** → copy the **Access key ID** and **Secret access key** immediately (the secret is shown once).

| Render variable | Value |
|---|---|
| `STORAGE_DRIVER` | `s3` (already in render.yaml) |
| `S3_ENDPOINT` | the endpoint from step 2 |
| `S3_REGION` | the region from step 2 (for example `eu-central-1`). **Not** `auto` |
| `S3_BUCKET` | `skilconomy-staging` |
| `S3_ACCESS_KEY_ID` / `S3_SECRET_ACCESS_KEY` | from step 3 |

Free-plan limits to check on the dashboard: database size (~500 MB), storage (~1 GB), the per-file upload limit, and **projects pause after about a
week without activity** (unpause in the dashboard). Fine for staging; production needs a paid plan.

## 5. Admin SQL
Supabase **SQL Editor** is where you run the `platform_settings` insert for bank details (see README, "Payments").

## 6. Checklist
- [ ] `DATABASE_URL` = transaction pooler (6543), `DIRECT_URL` = session pooler (5432)
- [ ] Bucket is private; S3 key limited to what you need; secret stored only in Render
- [ ] After the first deploy: `GET /api/v1/health/ready` is OK, Supabase **Table Editor** shows the tables and your admin in `users`
- [ ] Upload a test payment proof and see the object appear in the bucket
