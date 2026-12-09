/**
 * Input sanitization & validation helpers to strip dangerous HTML/script tags,
 * control characters, and SQL injection tokens before processing form or search input.
 */

const SQL_PATTERN = /(\b(SELECT|INSERT|UPDATE|DELETE|DROP|UNION|ALTER|EXEC|EXECUTE)\b\s+|(--|;|\/\*|\*\/))/gi;

export function sanitizeTextInput(value: string, maxLength = 500): string {
  if (typeof value !== 'string') return '';
  return value
    .replace(/[\u0000-\u001F\u007F]/g, ' ')
    .replace(/[<>]/g, '')
    .replace(SQL_PATTERN, ' ')
    .slice(0, maxLength);
}

export function sanitizeStrictSubmit(value: string, maxLength = 500): string {
  return sanitizeTextInput(value, maxLength).trim();
}

export function isValidEmail(email: string): boolean {
  const cleaned = sanitizeStrictSubmit(email, 254);
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(cleaned);
}

export function isValidPhone(phone: string): boolean {
  const cleaned = phone.replace(/[^\d+\-\s()]/g, '').trim();
  const digitsOnly = cleaned.replace(/\D/g, '');
  return digitsOnly.length >= 7 && digitsOnly.length <= 15;
}

export function sanitizePhoneInput(value: string): string {
  return value.replace(/[^\d+\-\s()]/g, '').slice(0, 20);
}
