import { z } from 'zod';
import { CodeableConceptSchema, ReferenceSchema, ExtensionSchema, MetaSchema, NarrativeSchema, FhirDateTimeSchema, IdentifierSchema } from './common';

/**
 * FHIR R4 ClinicalImpression schema.
 * Spec: https://hl7.org/fhir/R4/clinicalimpression.html
 * Required: status (1..1), subject (1..1)
 */

export const ClinicalImpressionSchema = z.object({
    resourceType: z.literal('ClinicalImpression'),
    id: z.string().optional(),
    meta: MetaSchema.optional(),
    text: NarrativeSchema.optional(),
    identifier: z.array(IdentifierSchema).optional(),
    status: z.enum(['in-progress', 'completed', 'entered-in-error', 'unknown']),
    statusReason: CodeableConceptSchema.optional(),
    code: CodeableConceptSchema.optional(),
    description: z.string().optional(),
    subject: ReferenceSchema,
    encounter: ReferenceSchema.optional(),
    effectiveDateTime: FhirDateTimeSchema.optional(),
    effectivePeriod: z.object({
        start: FhirDateTimeSchema.optional(),
        end: FhirDateTimeSchema.optional(),
    }).optional(),
    date: FhirDateTimeSchema.optional(),
    assessor: ReferenceSchema.optional(),
    previous: ReferenceSchema.optional(),
    problem: z.array(ReferenceSchema).optional(),
    investigation: z.array(z.object({
        code: CodeableConceptSchema,
        item: z.array(ReferenceSchema).optional(),
        extension: z.array(ExtensionSchema).optional(),
        modifierExtension: z.array(ExtensionSchema).optional(),
    })).optional(),
    protocol: z.array(z.string()).optional(),
    summary: z.string().optional(),
    finding: z.array(z.object({
        itemCodeableConcept: CodeableConceptSchema.optional(),
        itemReference: ReferenceSchema.optional(),
        basis: z.string().optional(),
        extension: z.array(ExtensionSchema).optional(),
        modifierExtension: z.array(ExtensionSchema).optional(),
    })).optional(),
    prognosisCodeableConcept: z.array(CodeableConceptSchema).optional(),
    prognosisReference: z.array(ReferenceSchema).optional(),
    supportingInfo: z.array(ReferenceSchema).optional(),
    note: z.array(z.object({ text: z.string() })).optional(),
    extension: z.array(ExtensionSchema).optional(),
    modifierExtension: z.array(ExtensionSchema).optional(),
});

export type ClinicalImpression = z.infer<typeof ClinicalImpressionSchema>;
