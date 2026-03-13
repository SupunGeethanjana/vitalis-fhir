import { z } from 'zod';
import { CodeableConceptSchema, ReferenceSchema, ExtensionSchema, MetaSchema, NarrativeSchema, IdentifierSchema } from './common';

/**
 * FHIR R4 Medication schema.
 * Spec: https://hl7.org/fhir/R4/medication.html
 */

export const MedicationSchema = z.object({
    resourceType: z.literal('Medication'),
    id: z.string().optional(),
    meta: MetaSchema.optional(),
    text: NarrativeSchema.optional(),
    identifier: z.array(IdentifierSchema).optional(),
    code: CodeableConceptSchema.optional(),
    status: z.enum(['active', 'inactive', 'entered-in-error']).optional(),
    manufacturer: ReferenceSchema.optional(),
    form: CodeableConceptSchema.optional(),
    amount: z.any().optional(),
    ingredient: z.array(z.object({
        itemCodeableConcept: CodeableConceptSchema.optional(),
        itemReference: ReferenceSchema.optional(),
        isActive: z.boolean().optional(),
        strength: z.any().optional(),
        extension: z.array(ExtensionSchema).optional(),
        modifierExtension: z.array(ExtensionSchema).optional(),
    })).optional(),
    batch: z.object({
        lotNumber: z.string().optional(),
        expirationDate: z.string().optional(),
        extension: z.array(ExtensionSchema).optional(),
        modifierExtension: z.array(ExtensionSchema).optional(),
    }).optional(),
    extension: z.array(ExtensionSchema).optional(),
    modifierExtension: z.array(ExtensionSchema).optional(),
});

export type Medication = z.infer<typeof MedicationSchema>;
