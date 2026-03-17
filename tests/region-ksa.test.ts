import { describe, it, expect } from 'vitest';
import { SaudiNationalIdSchema, SaudiIqamaIdSchema, SaudiPatientSchema } from '../src/r4/ksa';

describe('Saudi Core (KSA-Core) Validation', () => {

    describe('Saudi Identifiers', () => {
        it('should validate a correct Saudi National ID (starts with 1)', () => {
            const validId = { system: 'http://nphies.sa/identifier/nationalid', value: '1098765432' };
            expect(SaudiNationalIdSchema.safeParse(validId).success).toBe(true);
        });

        it('should reject an invalid Saudi National ID (starts with 2)', () => {
            const invalidId = { system: 'http://nphies.sa/identifier/nationalid', value: '2098765432' };
            expect(SaudiNationalIdSchema.safeParse(invalidId).success).toBe(false);
        });

        it('should validate a correct Saudi Iqama ID (starts with 2)', () => {
            const validIqama = { system: 'http://nphies.sa/identifier/iqama', value: '2345678901' };
            expect(SaudiIqamaIdSchema.safeParse(validIqama).success).toBe(true);
        });
    });

    describe('SaudiPatientSchema', () => {
        it('should validate a patient with a Saudi National ID', () => {
            const saudiPatient = {
                resourceType: 'Patient',
                identifier: [
                    { system: 'http://nphies.sa/identifier/nationalid', value: '1122334455' }
                ],
                name: [{ family: 'Al-Anzi', given: ['Fahad'] }],
                gender: 'male'
            };
            const result = SaudiPatientSchema.safeParse(saudiPatient);
            expect(result.success).toBe(true);
        });

        it('should reject a patient without a Saudi identifier', () => {
            const nonSaudiPatient = {
                resourceType: 'Patient',
                identifier: [
                    { system: 'http://hospital.org/ids', value: '123' }
                ],
                name: [{ family: 'Doe', given: ['John'] }]
            };
            const result = SaudiPatientSchema.safeParse(nonSaudiPatient);
            expect(result.success).toBe(false);
            if (!result.success) {
                expect((result.error.issues as any)?.[0].message).toContain('at least one valid Saudi National ID or Iqama ID');
            }
        });
    });
});
