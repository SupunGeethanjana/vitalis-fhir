import { describe, it, expect } from 'vitest';
import { ObservationSchema } from '../src/r4/observation-schema';

describe('ObservationSchema validation', () => {
    it('validates a correct FHIR R4 Observation resource', () => {
        const validObservation = {
            resourceType: 'Observation',
            status: 'final',
            code: {
                coding: [{ system: 'http://loinc.org', code: '8867-4', display: 'Heart rate' }]
            },
            valueQuantity: {
                value: 60,
                unit: 'beats/minute',
                system: 'http://unitsofmeasure.org',
                code: '/min'
            }
        };

        const result = ObservationSchema.safeParse(validObservation);
        expect(result.success).toBe(true);
    });

    it('rejects an Observation with missing required fields (e.g. status)', () => {
        const invalidObservation = {
            resourceType: 'Observation',
            code: {
                coding: [{ system: 'http://loinc.org', code: '8867-4' }]
            }
        };

        const result = ObservationSchema.safeParse(invalidObservation);
        expect(result.success).toBe(false);
    });
});
