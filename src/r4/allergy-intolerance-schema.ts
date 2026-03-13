import { z } from 'zod';
import { CodeableConceptSchema, ReferenceSchema, ExtensionSchema, MetaSchema, NarrativeSchema, FhirDateTimeSchema, IdentifierSchema } from './common';

/**
 * FHIR R4 AllergyIntolerance schema.
 * Spec: https://hl7.org/fhir/R4/allergyintolerance.html
 * Required: patient (1..1)
 */

const AllergyIntoleranceReactionSchema = z.object({
    substance: CodeableConceptSchema.optional(),
    manifestation: z.array(CodeableConceptSchema).min(1),
    description: z.string().optional(),
    severity: z.enum(['mild', 'moderate', 'severe']).optional(),
    exposureRoute: CodeableConceptSchema.optional(),
    extension: z.array(ExtensionSchema).optional(),
    modifierExtension: z.array(ExtensionSchema).optional(),
});

/**
 * Zod schema for validating FHIR R4 AllergyIntolerance resources.
 */
export const AllergyIntoleranceSchema = z.object({
    resourceType: z.literal('AllergyIntolerance'),
    id: z.string().optional(),
    identifier: z.array(IdentifierSchema).optional(),
    meta: MetaSchema.optional(),
    text: NarrativeSchema.optional(),
    clinicalStatus: CodeableConceptSchema.optional(),
    verificationStatus: CodeableConceptSchema.optional(),
    type: z.enum(['allergy', 'intolerance']).optional(),
    category: z.array(z.enum(['food', 'medication', 'environment', 'biologic'])).optional(),
    criticality: z.enum(['low', 'high', 'unable-to-assess']).optional(),
    code: CodeableConceptSchema.optional(),
    patient: ReferenceSchema,
    encounter: ReferenceSchema.optional(),
    recordedDate: FhirDateTimeSchema.optional(),
    recorder: ReferenceSchema.optional(),
    asserter: ReferenceSchema.optional(),
    note: z.array(z.object({ text: z.string() })).optional(),
    reaction: z.array(AllergyIntoleranceReactionSchema).optional(),
    extension: z.array(ExtensionSchema).optional(),
    modifierExtension: z.array(ExtensionSchema).optional(),
});

/**
 * TypeScript type inferred from the AllergyIntolerance schema.
 */
export type AllergyIntolerance = z.infer<typeof AllergyIntoleranceSchema>;
