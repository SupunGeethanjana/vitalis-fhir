import { z } from 'zod';
import { CodeableConceptSchema, ReferenceSchema, ExtensionSchema, MetaSchema, NarrativeSchema, FhirDateTimeSchema, IdentifierSchema } from './common';

/**
 * FHIR R4 FamilyMemberHistory schema.
 * Spec: https://hl7.org/fhir/R4/familymemberhistory.html
 * Required: status (1..1), patient (1..1), relationship (1..1)
 */

export const FamilyMemberHistorySchema = z.object({
    resourceType: z.literal('FamilyMemberHistory'),
    id: z.string().optional(),
    meta: MetaSchema.optional(),
    text: NarrativeSchema.optional(),
    identifier: z.array(IdentifierSchema).optional(),
    instantiatesCanonical: z.array(z.string()).optional(),
    instantiatesUri: z.array(z.string()).optional(),
    status: z.enum(['partial', 'completed', 'entered-in-error', 'health-unknown']),
    dataAbsentReason: CodeableConceptSchema.optional(),
    patient: ReferenceSchema,
    date: FhirDateTimeSchema.optional(),
    name: z.string().optional(),
    relationship: CodeableConceptSchema,
    sex: CodeableConceptSchema.optional(),
    bornPeriod: z.object({
        start: FhirDateTimeSchema.optional(),
        end: FhirDateTimeSchema.optional(),
    }).optional(),
    bornDate: z.string().optional(),
    bornString: z.string().optional(),
    ageAge: z.any().optional(),
    ageRange: z.any().optional(),
    ageString: z.string().optional(),
    estimatedAge: z.boolean().optional(),
    deceasedBoolean: z.boolean().optional(),
    deceasedAge: z.any().optional(),
    deceasedRange: z.any().optional(),
    deceasedDate: z.string().optional(),
    deceasedString: z.string().optional(),
    reasonCode: z.array(CodeableConceptSchema).optional(),
    reasonReference: z.array(ReferenceSchema).optional(),
    note: z.array(z.object({ text: z.string() })).optional(),
    condition: z.array(z.object({
        code: CodeableConceptSchema,
        outcome: CodeableConceptSchema.optional(),
        contributedToDeath: z.boolean().optional(),
        onsetAge: z.any().optional(),
        onsetRange: z.any().optional(),
        onsetPeriod: z.any().optional(),
        onsetString: z.string().optional(),
        note: z.array(z.object({ text: z.string() })).optional(),
        extension: z.array(ExtensionSchema).optional(),
        modifierExtension: z.array(ExtensionSchema).optional(),
    })).optional(),
    extension: z.array(ExtensionSchema).optional(),
    modifierExtension: z.array(ExtensionSchema).optional(),
});

export type FamilyMemberHistory = z.infer<typeof FamilyMemberHistorySchema>;
