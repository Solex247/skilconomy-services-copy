-- Rules Prisma cannot express. Append this file to the FIRST migration:
--   npx prisma migrate dev --create-only --name init
--   (append the contents of this file to prisma/migrations/<timestamp>_init/migration.sql)
--   npx prisma migrate dev
-- Table names are snake_case (@@map); column names keep Prisma's camelCase, so they are quoted.

-- ── Emails are stored lowercase ──
ALTER TABLE "users"        ADD CONSTRAINT users_email_lowercase        CHECK ("email" = lower("email"));
ALTER TABLE "leads"        ADD CONSTRAINT leads_email_lowercase        CHECK ("email" = lower("email"));
ALTER TABLE "applications" ADD CONSTRAINT applications_email_lowercase CHECK ("email" = lower("email"));

-- ── Cohorts: capacity can never be exceeded, dates make sense ──
ALTER TABLE "cohorts" ADD CONSTRAINT cohorts_capacity_positive CHECK ("capacity" > 0);
ALTER TABLE "cohorts" ADD CONSTRAINT cohorts_seats_within_capacity CHECK ("seatsTaken" >= 0 AND "seatsTaken" <= "capacity");
ALTER TABLE "cohorts" ADD CONSTRAINT cohorts_dates_ordered CHECK ("endDate" IS NULL OR "endDate" >= "startDate");
ALTER TABLE "cohorts" ADD CONSTRAINT cohorts_application_window_ordered
  CHECK ("applicationOpensAt" IS NULL OR "applicationClosesAt" IS NULL OR "applicationClosesAt" >= "applicationOpensAt");

-- ── Money is never negative ──
ALTER TABLE "services"   ADD CONSTRAINT services_price_non_negative   CHECK ("priceAmount" IS NULL OR "priceAmount" >= 0);
ALTER TABLE "services"   ADD CONSTRAINT services_price_matches_model
  CHECK (("pricingModel" = 'CONTACT_FOR_QUOTE') OR "priceAmount" IS NOT NULL);
ALTER TABLE "service_price_history" ADD CONSTRAINT price_history_non_negative CHECK ("priceAmount" IS NULL OR "priceAmount" >= 0);
ALTER TABLE "programmes" ADD CONSTRAINT programmes_fee_non_negative  CHECK ("feeAmount" >= 0);
ALTER TABLE "cohorts"    ADD CONSTRAINT cohorts_fee_non_negative     CHECK ("feeAmount" IS NULL OR "feeAmount" >= 0);
ALTER TABLE "orders"     ADD CONSTRAINT orders_amount_non_negative   CHECK ("amount" >= 0);
ALTER TABLE "payments"   ADD CONSTRAINT payments_amount_non_negative CHECK ("amount" >= 0);

-- ── Decisions and rejections must carry a reason ──
ALTER TABLE "admission_decisions" ADD CONSTRAINT decisions_reject_needs_reason
  CHECK ("decision" <> 'REJECT' OR ("reason" IS NOT NULL AND length(btrim("reason")) > 0));
ALTER TABLE "payments" ADD CONSTRAINT payments_rejected_needs_reason
  CHECK ("status" <> 'REJECTED' OR ("rejectionReason" IS NOT NULL AND length(btrim("rejectionReason")) > 0));
ALTER TABLE "payment_proofs" ADD CONSTRAINT proofs_rejected_needs_reason
  CHECK ("status" <> 'REJECTED' OR ("rejectionReason" IS NOT NULL AND length(btrim("rejectionReason")) > 0));

-- ── A payment can only be VERIFIED by a named person at a known time ──
ALTER TABLE "payments" ADD CONSTRAINT payments_verified_needs_verifier
  CHECK ("status" <> 'VERIFIED' OR ("verifiedById" IS NOT NULL AND "verifiedAt" IS NOT NULL));
ALTER TABLE "orders" ADD CONSTRAINT orders_paid_needs_paid_at
  CHECK ("status" <> 'PAID' OR "paidAt" IS NOT NULL);

-- ── Resources: FILE needs a file, LINK needs a URL ──
ALTER TABLE "resources" ADD CONSTRAINT resources_kind_payload
  CHECK (("kind" = 'FILE' AND "fileId" IS NOT NULL) OR ("kind" = 'LINK' AND "linkUrl" IS NOT NULL));

-- ── Files ──
ALTER TABLE "file_objects" ADD CONSTRAINT file_objects_size_positive CHECK ("sizeBytes" > 0);

-- ── Notifications ──
ALTER TABLE "notifications" ADD CONSTRAINT notifications_attempts_valid CHECK ("attempts" >= 0 AND "maxAttempts" > 0);

-- ── Audit log is append-only: no UPDATE, no DELETE, no TRUNCATE ──
CREATE OR REPLACE FUNCTION audit_logs_block_mutation() RETURNS trigger AS $$
BEGIN
  RAISE EXCEPTION 'audit_logs is append-only (% blocked)', TG_OP USING ERRCODE = 'integrity_constraint_violation';
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER audit_logs_no_update_delete
  BEFORE UPDATE OR DELETE ON "audit_logs"
  FOR EACH ROW EXECUTE FUNCTION audit_logs_block_mutation();

CREATE TRIGGER audit_logs_no_truncate
  BEFORE TRUNCATE ON "audit_logs"
  FOR EACH STATEMENT EXECUTE FUNCTION audit_logs_block_mutation();

-- ── Cohort sessions: a session must end after it starts ──
ALTER TABLE "cohort_sessions" ADD CONSTRAINT cohort_sessions_ends_after_start CHECK ("endsAt" > "startsAt");
