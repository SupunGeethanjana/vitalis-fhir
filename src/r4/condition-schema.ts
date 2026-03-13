import { z } from 'zod';
import { CodeableConceptSchema, ReferenceSchema, ExtensionSchema, MetaSchema, NarrativeSchema, FhirDateTimeSchema, IdentifierSchema } from './common';

/**
 * FHIR R4 Condition schema.
 * Spec: https://hl7.org/fhir/R4/condition.html
 * Required: subject (1..1)
 */

/**
 * Zod schema for validating FHIR R4 Condition resources.
 */
export const ConditionSchema = z.object({
    resourceType: z.literal('Condition'),
    id: z.string().optional(),
    identifier: z.array(IdentifierSchema).optional(),
    meta: MetaSchema.optional(),
    text: NarrativeSchema.optional(),
    clinicalStatus: CodeableConceptSchema.optional(),
    verificationStatus: CodeableConceptSchema.optional(),
    category: z.array(CodeableConceptSchema).optional(),
    severity: CodeableConceptSchema.optional(),
    code: CodeableConceptSchema.optional(),
    subject: ReferenceSchema,
    encounter: ReferenceSchema.optional(),
    onsetDateTime: FhirDateTimeSchema.optional(),
    recordedDate: FhirDateTimeSchema.optional(),
    recorder: ReferenceSchema.optional(),
    asserter: ReferenceSchema.optional(),
    extension: z.array(ExtensionSchema).optional(),
    modifierExtension: z.array(ExtensionSchema).optional(),
});

/**
 * TypeScript type inferred from the Condition schema.
 */
export type Condition = z.infer<typeof ConditionSchema>;
