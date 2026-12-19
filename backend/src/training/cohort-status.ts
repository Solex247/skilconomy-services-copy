export type AdmissionStatus = 'OPEN' | 'WAITLIST' | 'CLOSED';

export interface CohortForStatus {
  status: string;
  capacity: number;
  seatsTaken: number;
  waitlistEnabled: boolean;
  applicationOpensAt: Date | null;
  applicationClosesAt: Date | null;
}

/**
 * The public "cohort status" from the flow: Open, Waitlist or Closed.
 * Seats are only taken at enrolment (after payment is verified), so a cohort stays OPEN until
 * enrolments fill it. Whether to reserve seats at admission is a pending product-owner decision.
 */
export function computeAdmissionStatus(cohort: CohortForStatus, now = new Date()): AdmissionStatus {
  if (cohort.status !== 'OPEN') return 'CLOSED';
  if (cohort.applicationOpensAt && cohort.applicationOpensAt > now) return 'CLOSED';
  if (cohort.applicationClosesAt && cohort.applicationClosesAt <= now) return 'CLOSED';
  if (cohort.seatsTaken >= cohort.capacity) return cohort.waitlistEnabled ? 'WAITLIST' : 'CLOSED';
  return 'OPEN';
}
