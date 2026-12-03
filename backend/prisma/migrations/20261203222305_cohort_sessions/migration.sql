-- CreateTable
CREATE TABLE "cohort_sessions" (
    "id" UUID NOT NULL,
    "cohortId" UUID NOT NULL,
    "title" TEXT NOT NULL,
    "description" TEXT,
    "startsAt" TIMESTAMPTZ(3) NOT NULL,
    "endsAt" TIMESTAMPTZ(3) NOT NULL,
    "location" TEXT,
    "joinUrl" TEXT,
    "createdById" UUID,
    "createdAt" TIMESTAMPTZ(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMPTZ(3) NOT NULL,

    CONSTRAINT "cohort_sessions_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "cohort_sessions_cohortId_startsAt_idx" ON "cohort_sessions"("cohortId", "startsAt");

-- AddForeignKey
ALTER TABLE "cohort_sessions" ADD CONSTRAINT "cohort_sessions_cohortId_fkey" FOREIGN KEY ("cohortId") REFERENCES "cohorts"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "cohort_sessions" ADD CONSTRAINT "cohort_sessions_createdById_fkey" FOREIGN KEY ("createdById") REFERENCES "users"("id") ON DELETE SET NULL ON UPDATE CASCADE;

ALTER TABLE "cohort_sessions" ADD CONSTRAINT cohort_sessions_ends_after_start CHECK ("endsAt" > "startsAt");