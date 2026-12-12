type WebsiteError = { status?: number | string; data?: { error?: string; errors?: Record<string, string> } };

export function applicationErrorMessage(error: unknown): string {
  const err = error as WebsiteError | null;
  if (err?.status === 409) return 'This email has already been used to apply for this job. You don’t need to submit again.';
  if (err?.status === 429) return 'Too many requests. Please wait a few minutes before trying again.';
  if (err?.status === 503) return 'Applications are temporarily unavailable. Please try again later.';
  return Object.values(err?.data?.errors || {})[0] || err?.data?.error || 'Could not submit application. Please try again.';
}

export function adminLoginErrorMessage(error: unknown): string {
  const err = error as WebsiteError | null;
  if (err?.status === 429) return 'Too many login attempts from this network. Please wait before trying again.';
  if (err?.status === 503) return 'Admin sign-in is temporarily unavailable. Please try again later.';
  return err?.data?.error || 'Login failed. Please check your credentials.';
}
