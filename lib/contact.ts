export const CONTACT_INTEREST_OPTIONS = [
  "Annual Support for Schools",
  "Practical, Hands-on Learning",
  "After-School Enrichment Sessions",
  "Nature & Outdoor Learning",
  "Parent & Educator Workshops",
  "Community & Cultural Events",
  "Holiday & Seasonal Camps",
  "Other",
] as const;

export type ContactInterest = (typeof CONTACT_INTEREST_OPTIONS)[number];

export interface ContactFormValues {
  name: string;
  email: string;
  phone: string;
  organization: string;
  interest: string;
  message: string;
}

export type ContactFieldErrors = Partial<Record<keyof ContactFormValues, string>>;

export const CONTACT_LIMITS = {
  name: 100,
  email: 254,
  phone: 30,
  organization: 150,
  message: 3000,
} as const;

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function stripControlChars(value: string): string {
  return value.replace(/[\r\n\u0000-\u001f\u007f]+/g, " ").trim();
}

export function validateContactFields(raw: Partial<ContactFormValues>): {
  values: ContactFormValues;
  errors: ContactFieldErrors;
} {
  const values: ContactFormValues = {
    name: stripControlChars(typeof raw.name === "string" ? raw.name : ""),
    email: stripControlChars(typeof raw.email === "string" ? raw.email : ""),
    phone: stripControlChars(typeof raw.phone === "string" ? raw.phone : ""),
    organization: stripControlChars(
      typeof raw.organization === "string" ? raw.organization : ""
    ),
    interest: stripControlChars(typeof raw.interest === "string" ? raw.interest : ""),
    message: typeof raw.message === "string" ? raw.message.replace(/\r\n/g, "\n").trim() : "",
  };

  const errors: ContactFieldErrors = {};

  if (!values.name) {
    errors.name = "Please enter your name.";
  } else if (values.name.length > CONTACT_LIMITS.name) {
    errors.name = `Name must be ${CONTACT_LIMITS.name} characters or fewer.`;
  }

  if (!values.email) {
    errors.email = "Please enter your email address.";
  } else if (values.email.length > CONTACT_LIMITS.email || !EMAIL_PATTERN.test(values.email)) {
    errors.email = "Please enter a valid email address.";
  }

  if (values.phone.length > CONTACT_LIMITS.phone) {
    errors.phone = `Phone number must be ${CONTACT_LIMITS.phone} characters or fewer.`;
  }

  if (values.organization.length > CONTACT_LIMITS.organization) {
    errors.organization = `School name must be ${CONTACT_LIMITS.organization} characters or fewer.`;
  }

  if (!values.interest) {
    errors.interest = "Please select an area of interest.";
  } else if (
    !(CONTACT_INTEREST_OPTIONS as readonly string[]).includes(values.interest)
  ) {
    errors.interest = "Please choose one of the listed options.";
  }

  if (!values.message) {
    errors.message = "Please enter a short message.";
  } else if (values.message.length > CONTACT_LIMITS.message) {
    errors.message = `Message must be ${CONTACT_LIMITS.message} characters or fewer.`;
  }

  return { values, errors };
}
