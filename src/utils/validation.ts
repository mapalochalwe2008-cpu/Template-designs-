const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function validateEmail(raw: string): { valid: boolean; cleaned: string; error: string } {
  const cleaned = raw.trim();
  if (!cleaned) {
    return { valid: false, cleaned, error: 'Please enter an email address.' };
  }
  if (!EMAIL_PATTERN.test(cleaned)) {
    return { valid: false, cleaned, error: 'Please enter a valid email address.' };
  }
  return { valid: true, cleaned, error: '' };
}
