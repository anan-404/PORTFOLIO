/**
 * Administrator Allowlist Configuration for the Private Writing Studio (/studio).
 * Only explicitly listed email addresses can authenticate to create, edit, or delete articles.
 */
export const ADMIN_ALLOWLIST: string[] = [
  'anan.convo@gmail.com', // Primary authorized administrator
];

export function isAuthorizedAdmin(email?: string | null): boolean {
  if (!email) return false;
  const cleanEmail = email.trim().toLowerCase();
  return ADMIN_ALLOWLIST.some((allowed) => allowed.toLowerCase() === cleanEmail);
}
