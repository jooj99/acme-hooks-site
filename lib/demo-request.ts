export const demoFields = ["name", "email", "company", "message"] as const;

export type DemoField = (typeof demoFields)[number];
export type DemoErrors = Partial<Record<DemoField, string>>;

export type DemoResponse = { ok: true } | { ok: false; errors: DemoErrors };

const maxLength: Record<DemoField, number> = {
  name: 100,
  email: 254,
  company: 100,
  message: 2000,
};

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/** Returns one message per invalid field. An empty object means valid. */
export function validateDemoRequest(form: FormData): DemoErrors {
  const errors: DemoErrors = {};

  const read = (field: DemoField) => {
    const value = form.get(field);
    return typeof value === "string" ? value.trim() : "";
  };

  if (!read("name")) errors.name = "Enter your name.";
  if (!emailPattern.test(read("email"))) {
    errors.email = "Enter an email address, such as you@yourshop.com.";
  }
  if (!read("company")) errors.company = "Enter your shop’s name.";

  for (const field of demoFields) {
    if (read(field).length > maxLength[field]) {
      errors[field] = `Use ${maxLength[field]} characters or fewer.`;
    }
  }

  return errors;
}
