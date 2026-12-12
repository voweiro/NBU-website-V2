const requiredFields = ['fullName', 'email', 'coverLetter', 'resume'] as const;
export type FieldName = typeof requiredFields[number] | 'phone' | 'currentRole' | 'yearsOfExperience' | 'portfolioUrl' | 'linkedInUrl';
export type FormErrors = Partial<Record<FieldName, string>>;
const order: FieldName[] = ['fullName', 'email', 'phone', 'currentRole', 'yearsOfExperience', 'portfolioUrl', 'linkedInUrl', 'resume', 'coverLetter'];
export const MAX_CV_BYTES = 5 * 1024 * 1024;
export const COVER_LETTER_MAX = 5000;

export function checkApplication(values: Partial<Record<Exclude<FieldName, 'resume'>, string | null>>, file: Pick<File, 'name' | 'type' | 'size'> | null): FormErrors {
  const clean = (key: Exclude<FieldName, 'resume'>) => values[key]?.trim() || '';
  const errors: FormErrors = {};
  const name = clean('fullName'), email = clean('email'), phone = clean('phone'), letter = clean('coverLetter');
  if (!name) errors.fullName = 'Enter your full name.';
  else if (name.length > 150) errors.fullName = 'Use 150 characters or fewer.';
  if (!email || email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) errors.email = 'Enter a valid email address.';
  if (phone && (!/^\+?[\d\s().-]+$/.test(phone) || !/^\d{7,15}$/.test(phone.replace(/\D/g, '')))) errors.phone = 'Enter a phone number with 7 to 15 digits, or leave it blank.';
  for (const key of ['portfolioUrl', 'linkedInUrl'] as const) {
    const value = clean(key);
    if (!value) continue;
    try {
      const url = new URL(value);
      if (!['http:', 'https:'].includes(url.protocol) || url.username || url.password || value.length > 1000) throw new Error();
    } catch { errors[key] = 'Enter a web address starting with https:// or http://.'; }
  }
  if (!file) errors.resume = 'Choose a PDF CV.';
  else if (!/\.pdf$/i.test(file.name) || (file.type && file.type !== 'application/pdf')) errors.resume = 'Choose a PDF, not an image or Word document.';
  else if (!file.size || file.size > MAX_CV_BYTES) errors.resume = 'Choose a PDF that is larger than 0 bytes and no more than 5 MB.';
  if (letter.length < 40) errors.coverLetter = 'Enter at least 40 characters.';
  else if (letter.length > COVER_LETTER_MAX) errors.coverLetter = 'Use 5,000 characters or fewer.';
  return errors;
}

export function applicationResponseIssue(error: unknown): { message: string; fields?: FormErrors } {
  const err = error as { status?: number | string; data?: { error?: string; errors?: Record<string, unknown> } } | undefined;
  if (err?.status === 409) return { message: 'An application already exists for this role and email. You don’t need to submit again.', fields: { email: 'This email has already been used for this role.' } };
  if (err?.status === 404 || err?.status === 410) return { message: 'This vacancy is no longer accepting applications.' };
  if (err?.status === 413) return { message: 'The CV is too large. Choose a PDF up to 5 MB.', fields: { resume: 'Choose a smaller PDF.' } };
  if (err?.status === 429) return { message: 'Too many requests. Wait a few minutes before trying again. Your entries are still here.' };
  if (err?.status === 400 || err?.status === 422) {
    const fields: FormErrors = {};
    for (const name of order) {
      const value = err.data?.errors?.[name];
      if (typeof value === 'string') fields[name] = value;
    }
    if (Object.keys(fields).length) return { message: 'Check the highlighted fields and try again.', fields };
    if (typeof err.data?.error === 'string' && /\b(pdf|resume|cv)(?:\b|\/)/i.test(err.data.error)) {
      return { message: 'Check your CV and try again.', fields: { resume: err.data.error } };
    }
  }
  return { message: 'We couldn’t confirm your submission. Your entries are still here. Please try again; a duplicate won’t be saved.' };
}
