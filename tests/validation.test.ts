import { describe, expect, it } from 'vitest';
import { validateBailiffForm } from '../src/utils/validation';

describe('validateBailiffForm', () => {
  it('accepts valid bailiff data', () => {
    expect(
      validateBailiffForm({
        firstName: 'Anna',
        lastName: 'Nowak',
        courtName: 'Sąd Rejonowy w Krakowie',
        officeAddress: 'ul. Karmelicka 12, 31-128 Kraków',
        email: 'anna.nowak@example.pl',
        phone: '+48 502 345 678',
        status: 'active',
      }),
    ).toEqual({});
  });

  it('reports invalid bailiff data', () => {
    const errors = validateBailiffForm({
      firstName: '',
      lastName: 'N',
      courtName: 'SR',
      officeAddress: 'x',
      email: 'wrong',
      phone: 'abc',
      status: 'inactive',
    });

    expect(errors.firstName).toBeDefined();
    expect(errors.lastName).toBeDefined();
    expect(errors.courtName).toBeDefined();
    expect(errors.officeAddress).toBeDefined();
    expect(errors.email).toBeDefined();
    expect(errors.phone).toBeDefined();
  });
});
