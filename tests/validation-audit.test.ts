import { describe, it, expect } from 'vitest';
import { ObservationSchema, PatientSchema, MedicationRequestSchema, KSA } from '../src/r4';

describe('Validation Audit - Choice Elements', () => {
  it('should reject Observation with multiple value[x] fields', () => {
    const data = {
      resourceType: 'Observation',
      status: 'final',
      code: { coding: [{ system: 'http://loinc.org', code: '123' }] },
      valueQuantity: { value: 10, unit: 'mg' },
      valueString: 'Ten mg'
    };
    const result = ObservationSchema.safeParse(data);
    expect(result.success).toBe(false);
    if (!result.success) {
      expect((result.error.issues as any)?.[0].message).toContain('at most one value[x] field');
      expect((result.error.issues as any)?.[0].message).toContain('valueQuantity, valueString');
    }
  });

  it('should reject MedicationRequest with NO medication[x] fields', () => {
    const data = {
      resourceType: 'MedicationRequest',
      status: 'active',
      intent: 'order',
      subject: { reference: 'Patient/1' }
    };
    const result = MedicationRequestSchema.safeParse(data);
    expect(result.success).toBe(false);
    if (!result.success) {
      expect((result.error.issues as any)?.[0].message).toContain('exactly one of medicationCodeableConcept OR medicationReference (none given)');
    }
  });

  it('should reject MedicationRequest with BOTH medication[x] fields', () => {
    const data = {
      resourceType: 'MedicationRequest',
      status: 'active',
      intent: 'order',
      subject: { reference: 'Patient/1' },
      medicationCodeableConcept: { text: 'Tylenol' },
      medicationReference: { reference: 'Medication/1' }
    };
    const result = MedicationRequestSchema.safeParse(data);
    expect(result.success).toBe(false);
    if (!result.success) {
      expect((result.error.issues as any)?.[0].message).toContain('Found: medicationCodeableConcept, medicationReference');
    }
  });

  it('should reject Patient with multiple deceased[x] fields', () => {
    const data = {
      resourceType: 'Patient',
      deceasedBoolean: true,
      deceasedDateTime: '2023-01-01T10:00:00Z'
    };
    const result = PatientSchema.safeParse(data);
    expect(result.success).toBe(false);
    if (!result.success) {
      expect((result.error.issues as any)?.[0].message).toContain('at most one of deceasedBoolean OR deceasedDateTime');
    }
  });
});

describe('Validation Audit - Date/Time Primitives', () => {
  it('should return descriptive error for invalid FhirDate', () => {
    const data = {
      resourceType: 'Patient',
      birthDate: 'October 27, 2023' // Invalid format
    };
    const result = PatientSchema.safeParse(data);
    expect(result.success).toBe(false);
    if (!result.success) {
      const error = (result.error.issues as any).find((e: any) => e.path.includes('birthDate'));
      expect(error?.message).toBe('Invalid FHIR R4 date format (expected YYYY, YYYY-MM, or YYYY-MM-DD)');
    }
  });

  it('should return descriptive error for invalid FhirDateTime', () => {
    const data = {
      resourceType: 'Patient',
      deceasedDateTime: '2023-13-45T99:99:99' // Invalid values/format
    };
    const result = PatientSchema.safeParse(data);
    expect(result.success).toBe(false);
    if (!result.success) {
      const error = (result.error.issues as any).find((e: any) => e.path.includes('deceasedDateTime'));
      expect(error?.message).toBe('Invalid FHIR R4 dateTime format (e.g. 2023-10-27T10:30:00Z)');
    }
  });
});

describe('Validation Audit - Saudi Integration Regression', () => {
  it('should still validate KSA Patient correctly after PatientBaseSchema refactor', () => {
    const validSaudi = {
      resourceType: 'Patient',
      identifier: [{ system: KSA.SaudiSystems.NationalID, value: '1023456789' }],
      name: [{ family: 'Al-Anzi' }]
    };
    const result = KSA.SaudiPatientSchema.safeParse(validSaudi);
    expect(result.success).toBe(true);
  });

  it('should detect invalid Saudi format via strict superRefine', () => {
    const invalidSaudi = {
      resourceType: 'Patient',
      identifier: [{ system: KSA.SaudiSystems.NationalID, value: '2023456789' }], // Starts with 2 (Wrong for NatID)
      name: [{ family: 'Al-Anzi' }]
    };
    const result = KSA.SaudiPatientSchema.safeParse(invalidSaudi);
    expect(result.success).toBe(false);
    if (!result.success) {
      expect((result.error.issues as any)?.[0].message).toContain('Invalid Saudi ID');
    }
  });
});
