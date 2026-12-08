const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const MAX_EMAILS = 10;

export class HttpError extends Error {
  constructor(status, message) {
    super(message);
    this.status = status;
  }
}

export function requireText(value, label, maxLength = 200) {
  if (typeof value !== "string" || !value.trim()) {
    throw new HttpError(400, `${label} is required.`);
  }

  const text = value.trim();
  if (text.length > maxLength) {
    throw new HttpError(400, `${label} must be ${maxLength} characters or fewer.`);
  }

  return text;
}

export function validateEmails(emails) {
  if (!Array.isArray(emails) || emails.length < 1 || emails.length > MAX_EMAILS) {
    throw new HttpError(400, `Provide between 1 and ${MAX_EMAILS} email addresses.`);
  }

  const normalizedEmails = emails.map((email) => requireText(email, "Email", 254));
  if (normalizedEmails.some((email) => !EMAIL_PATTERN.test(email))) {
    throw new HttpError(400, "Every email address must be valid.");
  }

  return normalizedEmails;
}

export function validateDelayMinutes(value) {
  if (!Number.isInteger(value) || value < 1 || value > 60) {
    throw new HttpError(400, "Delay must be a whole number between 1 and 60 minutes.");
  }

  return value;
}

export function validateDecision(value) {
  if (value !== "approved" && value !== "rejected") {
    throw new HttpError(400, "Decision must be approved or rejected.");
  }

  return value;
}

export function validateOptionalBoolean(value, label) {
  if (value !== undefined && typeof value !== "boolean") {
    throw new HttpError(400, `${label} must be a boolean.`);
  }

  return value ?? false;
}
