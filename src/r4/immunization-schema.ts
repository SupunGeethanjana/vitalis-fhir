import { z } from 'zod';
import { CodeableConceptSchema, ReferenceSchema, ExtensionSchema, MetaSchema, NarrativeSchema, FhirDateSchema, FhirDateTimeSchema, IdentifierSchema } from './common';

/**
 * FHIR R4 Immunization schema.
 * Spec: https://hl7.org/fhir/R4/immunization.html
 * Required: status (1..1), vaccineCode (1..1), patient (1..1), occurrence[x] (1..1)
 */

export const ImmunizationSchema = z.object({
    resourceType: z.literal('Immunization'),
    id: z.string().optional(),
    meta: MetaSchema.optional(),
    text: NarrativeSchema.optional(),
    identifier: z.array(IdentifierSchema).optional(),
    status: z.enum(['completed', 'entered-in-error', 'not-done']),
    statusReason: CodeableConceptSchema.optional(),
    vaccineCode: CodeableConceptSchema,
    patient: ReferenceSchema,
    encounter: ReferenceSchema.optional(),
    occurrenceDateTime: FhirDateTimeSchema.optional(),
    occurrenceString: z.string().optional(),
    recorded: FhirDateTimeSchema.optional(),
    primarySource: z.boolean().optional(),
    reportOrigin: CodeableConceptSchema.optional(),
    location: ReferenceSchema.optional(),
    manufacturer: ReferenceSchema.optional(),
    lotNumber: z.string().optional(),
    expirationDate: FhirDateSchema.optional(),
    site: CodeableConceptSchema.optional(),
    route: CodeableConceptSchema.optional(),
    doseQuantity: z.any().optional(),
    performer: z.array(z.object({
        function: CodeableConceptSchema.optional(),
        actor: ReferenceSchema,
    })).optional(),
    note: z.array(z.object({ text: z.string() })).optional(),
    reasonCode: z.array(CodeableConceptSchema).optional(),
    reasonReference: z.array(ReferenceSchema).optional(),
    isSubpotent: z.boolean().optional(),
    subpotentReason: z.array(CodeableConceptSchema).optional(),
    education: z.array(z.object({
        documentType: z.string().optional(),
        reference: z.string().optional(),
        publicationDate: FhirDateTimeSchema.optional(),
        presentationDate: FhirDateTimeSchema.optional(),
    })).optional(),
    programEligibility: z.array(CodeableConceptSchema).optional(),
    fundingSource: CodeableConceptSchema.optional(),
    reaction: z.array(z.object({
        date: FhirDateTimeSchema.optional(),
        detail: ReferenceSchema.optional(),
        reported: z.boolean().optional(),
    })).optional(),
    protocolApplied: z.array(z.object({
        series: z.string().optional(),
        authority: ReferenceSchema.optional(),
        targetDisease: z.array(CodeableConceptSchema).optional(),
        doseNumberPositiveInt: z.number().int().positive().optional(),
        doseNumberString: z.string().optional(),
        seriesDosesPositiveInt: z.number().int().positive().optional(),
        seriesDosesString: z.string().optional(),
    })).optional(),
    extension: z.array(ExtensionSchema).optional(),
    modifierExtension: z.array(ExtensionSchema).optional(),
}).superRefine((data, ctx) => {
    if (!data.occurrenceDateTime && !data.occurrenceString) {
        ctx.addIssue({
            code: z.ZodIssueCode.custom,
            message: "Immunization must contain occurrenceDateTime OR occurrenceString (none given).",
            path: ["occurrenceDateTime", "occurrenceString"]
        });
    }
});

export type Immunization = z.infer<typeof ImmunizationSchema>;
