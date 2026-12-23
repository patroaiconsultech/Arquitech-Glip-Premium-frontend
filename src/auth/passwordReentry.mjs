// Authenticated workspace identifier only: never put passwords, email or
// session tokens in a reentry URL. Do not fall back to a different tenant.
export function passwordReentryUrl(me) {
  const tenant = me?.tenant_id;
  if (typeof tenant !== "string" || !tenant.trim() || tenant !== tenant.trim() || Array.from(tenant).length > 64 || /[\u0000-\u001f\u007f]/.test(tenant)) return null;
  return `/login?${new URLSearchParams({tenant}).toString()}`;
}
