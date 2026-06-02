import { FormEvent, useEffect, useState } from 'react';
import type { ApiError } from '../types/api';
import type { Bailiff, BailiffInput } from '../types/bailiff';
import { emptyBailiffInput } from '../types/bailiff';
import { type BailiffFormErrors, validateBailiffForm } from '../utils/validation';

type BailiffFormProps = {
  selectedBailiff?: Bailiff;
  apiFieldErrors?: ApiError['fields'];
  isSubmitting?: boolean;
  onSubmit: (values: BailiffInput, id?: string) => Promise<void>;
  onCancelEdit: () => void;
};

export function BailiffForm({ selectedBailiff, apiFieldErrors, isSubmitting, onSubmit, onCancelEdit }: BailiffFormProps) {
  const [values, setValues] = useState<BailiffInput>(emptyBailiffInput);
  const [errors, setErrors] = useState<BailiffFormErrors>({});

  useEffect(() => {
    if (selectedBailiff) {
      const { id: _id, ...input } = selectedBailiff;
      setValues(input);
      setErrors({});
    } else {
      setValues(emptyBailiffInput);
      setErrors({});
    }
  }, [selectedBailiff]);

  useEffect(() => {
    if (apiFieldErrors) {
      setErrors((current) => ({ ...current, ...apiFieldErrors }));
    }
  }, [apiFieldErrors]);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const validationErrors = validateBailiffForm(values);
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    await onSubmit(values, selectedBailiff?.id);
  }

  function updateField<K extends keyof BailiffInput>(field: K, value: BailiffInput[K]) {
    setValues((current) => ({ ...current, [field]: value }));
  }

  const mode = selectedBailiff ? 'Edycja komornika' : 'Nowy komornik';

  return (
    <form className="panel form-panel" onSubmit={handleSubmit} noValidate>
      <div className="panel-heading">
        <h2>{mode}</h2>
        {selectedBailiff ? (
          <button type="button" className="secondary" onClick={onCancelEdit} disabled={isSubmitting}>
            Nowy wpis
          </button>
        ) : null}
      </div>

      <div className="form-grid">
        <Field label="Imię" name="firstName" value={values.firstName} error={errors.firstName} onChange={updateField} />
        <Field label="Nazwisko" name="lastName" value={values.lastName} error={errors.lastName} onChange={updateField} />
        <Field label="Sąd" name="courtName" value={values.courtName} error={errors.courtName} onChange={updateField} />
        <Field
          label="Adres kancelarii"
          name="officeAddress"
          value={values.officeAddress}
          error={errors.officeAddress}
          onChange={updateField}
        />
        <Field label="E-mail" name="email" type="email" value={values.email} error={errors.email} onChange={updateField} />
        <Field label="Telefon" name="phone" value={values.phone} error={errors.phone} onChange={updateField} />
        <label className="field">
          <span>Status</span>
          <select value={values.status} onChange={(event) => updateField('status', event.target.value as BailiffInput['status'])}>
            <option value="active">Aktywny</option>
            <option value="suspended">Zawieszony</option>
            <option value="inactive">Nieaktywny</option>
          </select>
          {errors.status ? <strong className="field-error">{errors.status}</strong> : null}
        </label>
      </div>

      <button type="submit" disabled={isSubmitting}>
        {isSubmitting ? 'Zapisywanie...' : selectedBailiff ? 'Zapisz zmiany' : 'Dodaj komornika'}
      </button>
    </form>
  );
}

type FieldProps<K extends keyof BailiffInput> = {
  label: string;
  name: K;
  type?: string;
  value: BailiffInput[K];
  error?: string;
  onChange: (field: K, value: BailiffInput[K]) => void;
};

function Field<K extends keyof BailiffInput>({ label, name, type = 'text', value, error, onChange }: FieldProps<K>) {
  return (
    <label className="field">
      <span>{label}</span>
      <input type={type} name={name} value={String(value)} onChange={(event) => onChange(name, event.target.value as BailiffInput[K])} />
      {error ? <strong className="field-error">{error}</strong> : null}
    </label>
  );
}
