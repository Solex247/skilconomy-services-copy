/**
 * The single source of truth for permissions and the roles that hold them.
 * `npm run seed` syncs these into the database. Guards check permission keys, never role names.
 */
export const PERMISSIONS = {
  // staff and access
  STAFF_READ: 'staff:read',
  STAFF_INVITE: 'staff:invite',
  STAFF_UPDATE: 'staff:update',
  ROLES_ASSIGN: 'roles:assign',
  AUDIT_READ: 'audit:read',
  SETTINGS_WRITE: 'settings:write',
  // services and CRM
  SERVICES_READ: 'services:read',
  SERVICES_WRITE: 'services:write',
  LEADS_READ: 'leads:read',
  LEADS_WRITE: 'leads:write',
  CONSULTATIONS_WRITE: 'consultations:write',
  // training
  PROGRAMMES_WRITE: 'programmes:write',
  COHORTS_WRITE: 'cohorts:write',
  APPLICATIONS_READ: 'applications:read',
  APPLICATIONS_REVIEW: 'applications:review',
  ADMISSIONS_DECIDE: 'admissions:decide',
  // payments
  ORDERS_READ: 'orders:read',
  PAYMENTS_READ: 'payments:read',
  PAYMENTS_VERIFY: 'payments:verify',
  PAYMENTS_REJECT: 'payments:reject',
  ENROLLMENTS_READ: 'enrollments:read',
  // student experience and content
  RESOURCES_WRITE: 'resources:write',
  ANNOUNCEMENTS_WRITE: 'announcements:write',
  CONTENT_WRITE: 'content:write',
  FILES_WRITE: 'files:write',
} as const;

export type PermissionKey = (typeof PERMISSIONS)[keyof typeof PERMISSIONS];

export const ALL_PERMISSIONS: PermissionKey[] = Object.values(PERMISSIONS);

export const ROLE_KEYS = {
  SUPER_ADMIN: 'SUPER_ADMIN',
  OPERATIONS_ADMIN: 'OPERATIONS_ADMIN',
  ADMISSIONS_OFFICER: 'ADMISSIONS_OFFICER',
  FINANCE_OFFICER: 'FINANCE_OFFICER',
  CONTENT_MANAGER: 'CONTENT_MANAGER',
  SERVICE_MANAGER: 'SERVICE_MANAGER',
} as const;

export interface RoleDefinition {
  key: string;
  name: string;
  description: string;
  permissions: PermissionKey[];
}

const P = PERMISSIONS;

export const ROLE_DEFINITIONS: RoleDefinition[] = [
  {
    key: ROLE_KEYS.SUPER_ADMIN,
    name: 'Super Admin',
    description: 'Full access, including staff invitations and role assignment.',
    permissions: ALL_PERMISSIONS,
  },
  {
    key: ROLE_KEYS.OPERATIONS_ADMIN,
    name: 'Operations Admin',
    description: 'Runs day-to-day operations. Cannot verify payments or assign roles.',
    permissions: [
      P.STAFF_READ, P.AUDIT_READ, P.SETTINGS_WRITE,
      P.SERVICES_READ, P.SERVICES_WRITE, P.LEADS_READ, P.LEADS_WRITE, P.CONSULTATIONS_WRITE,
      P.PROGRAMMES_WRITE, P.COHORTS_WRITE, P.APPLICATIONS_READ, P.ENROLLMENTS_READ,
      P.ORDERS_READ, P.PAYMENTS_READ,
      P.RESOURCES_WRITE, P.ANNOUNCEMENTS_WRITE, P.CONTENT_WRITE, P.FILES_WRITE,
    ],
  },
  {
    key: ROLE_KEYS.ADMISSIONS_OFFICER,
    name: 'Admissions Officer',
    description: 'Reviews applications and records admission decisions.',
    permissions: [
      P.APPLICATIONS_READ, P.APPLICATIONS_REVIEW, P.ADMISSIONS_DECIDE, P.ENROLLMENTS_READ,
    ],
  },
  {
    key: ROLE_KEYS.FINANCE_OFFICER,
    name: 'Finance Officer',
    description: 'The only role that verifies or rejects payments.',
    permissions: [
      P.ORDERS_READ, P.PAYMENTS_READ, P.PAYMENTS_VERIFY, P.PAYMENTS_REJECT, P.ENROLLMENTS_READ,
    ],
  },
  {
    key: ROLE_KEYS.CONTENT_MANAGER,
    name: 'Content Manager',
    description: 'Manages programmes, cohorts, resources, announcements and website content.',
    permissions: [
      P.PROGRAMMES_WRITE, P.COHORTS_WRITE, P.RESOURCES_WRITE, P.ANNOUNCEMENTS_WRITE,
      P.CONTENT_WRITE, P.FILES_WRITE,
    ],
  },
  {
    key: ROLE_KEYS.SERVICE_MANAGER,
    name: 'Service Manager',
    description: 'Manages the service catalogue, leads and consultations.',
    permissions: [
      P.SERVICES_READ, P.SERVICES_WRITE, P.LEADS_READ, P.LEADS_WRITE, P.CONSULTATIONS_WRITE,
      P.FILES_WRITE,
    ],
  },
];
