import { z } from 'zod';
import { CodeableConceptSchema, ReferenceSchema, ExtensionSchema, MetaSchema, NarrativeSchema, FhirDateTimeSchema, IdentifierSchema } from './common';

/**
 * FHIR R4 Procedure schema.
 * Spec: https://hl7.org/fhir/R4/procedure.html
 * Required: status (1..1), subject (1..1)
 */

export const ProcedureSchema = z.object({
    resourceType: z.literal('Procedure'),
    id: z.string().optional(),
    meta: MetaSchema.optional(),
    text: NarrativeSchema.optional(),
    identifier: z.array(IdentifierSchema).optional(),
    instantiatesCanonical: z.array(z.string()).optional(),
    instantiatesUri: z.array(z.string()).optional(),
    basedOn: z.array(ReferenceSchema).optional(),
    partOf: z.array(ReferenceSchema).optional(),
    status: z.enum(['planned', 'in-progress', 'not-done', 'on-hold', 'stopped', 'completed', 'entered-in-error', 'unknown']),
    statusReason: CodeableConceptSchema.optional(),
    category: CodeableConceptSchema.optional(),
    code: CodeableConceptSchema.optional(),
    subject: ReferenceSchema,
    encounter: ReferenceSchema.optional(),
    performedDateTime: FhirDateTimeSchema.optional(),
    performedPeriod: z.object({
        start: FhirDateTimeSchema.optional(),
        end: FhirDateTimeSchema.optional(),
    }).optional(),
    performedString: z.string().optional(),
    performedAge: z.any().optional(),
    performedRange: z.any().optional(),
    recorder: ReferenceSchema.optional(),
    asserter: ReferenceSchema.optional(),
    performer: z.array(z.object({
        function: CodeableConceptSchema.optional(),
        actor: ReferenceSchema,
        onBehalfOf: ReferenceSchema.optional(),
        extension: z.array(ExtensionSchema).optional(),
        modifierExtension: z.array(ExtensionSchema).optional(),
    })).optional(),
    location: ReferenceSchema.optional(),
    reasonCode: z.array(CodeableConceptSchema).optional(),
    reasonReference: z.array(ReferenceSchema).optional(),
    bodySite: z.array(CodeableConceptSchema).optional(),
    outcome: CodeableConceptSchema.optional(),
    report: z.array(ReferenceSchema).optional(),
    complication: z.array(CodeableConceptSchema).optional(),
    complicationDetail: z.array(ReferenceSchema).optional(),
    followUp: z.array(CodeableConceptSchema).optional(),
    note: z.array(z.object({ text: z.string() })).optional(),
    focalDevice: z.array(z.object({
        action: CodeableConceptSchema.optional(),
        manipulated: ReferenceSchema,
        extension: z.array(ExtensionSchema).optional(),
        modifierExtension: z.array(ExtensionSchema).optional(),
    })).optional(),
    usedReference: z.array(ReferenceSchema).optional(),
    usedCode: z.array(CodeableConceptSchema).optional(),
    extension: z.array(ExtensionSchema).optional(),
    modifierExtension: z.array(ExtensionSchema).optional(),
}).superRefine((data, ctx) => {
    // 1. performed[x] choice element (0..1)
    const performedFields = ['performedDateTime', 'performedPeriod', 'performedString', 'performedAge', 'performedRange'];
    const presentPerformed = performedFields.filter(f => (data as any)[f] !== undefined);

    if (presentPerformed.length > 1) {
        ctx.addIssue({
            code: z.ZodIssueCode.custom,
            message: `Procedure must contain at most one of performedDateTime, performedPeriod, performedString, performedAge, OR performedRange. Found: ${presentPerformed.join(', ')}`,
            path: presentPerformed
        });
    }
});

export type Procedure = z.infer<typeof ProcedureSchema>;
