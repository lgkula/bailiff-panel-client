import type { BailiffInput } from '../types/bailiff';

export type BailiffFormErrors = Partial<Record<keyof BailiffInput, string>>;

export function validateBailiffForm(values: BailiffInput): BailiffFormErrors {
  const errors: BailiffFormErrors = {};

  validateText(values.firstName, 'firstName', errors, 2, 50);
  validateText(values.lastName, 'lastName', errors, 2, 80);
  validateText(values.courtName, 'courtName', errors, 3, 120);
  validateText(values.officeAddress, 'officeAddress', errors, 5, 200);

  if (!values.email.trim()) {
    errors.email = 'Pole jest wymagane.';
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) {
    errors.email = 'Podaj poprawny adres e-mail.';
  }

  if (!values.phone.trim()) {
    errors.phone = 'Pole jest wymagane.';
  } else if (!/^\+?[0-9][0-9\s-]{6,20}$/.test(values.phone.trim())) {
    errors.phone = 'Podaj poprawny numer telefonu.';
  }

  if (!['active', 'suspended', 'inactive'].includes(values.status)) {
    errors.status = 'Wybierz poprawny status.';
  }

  return errors;
}

function validateText(
  value: string,
  field: keyof BailiffInput,
  errors: BailiffFormErrors,
  min: number,
  max: number,
): void {
  const length = value.trim().length;

  if (length === 0) {
    errors[field] = 'Pole jest wymagane.';
    return;
  }

  if (length < min || length > max) {
    errors[field] = `Pole musi mieć od ${min} do ${max} znaków.`;
  }
}
