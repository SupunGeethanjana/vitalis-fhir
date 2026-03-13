import { z } from 'zod';
import { CodeableConceptSchema, ReferenceSchema, ExtensionSchema, MetaSchema, NarrativeSchema, FhirDateTimeSchema, IdentifierSchema } from './common';

/**
 * FHIR R4 DiagnosticReport schema.
 * Spec: https://hl7.org/fhir/R4/diagnosticreport.html
 * Required: status (1..1), code (1..1)
 */

export const DiagnosticReportSchema = z.object({
    resourceType: z.literal('DiagnosticReport'),
    id: z.string().optional(),
    meta: MetaSchema.optional(),
    text: NarrativeSchema.optional(),
    identifier: z.array(IdentifierSchema).optional(),
    basedOn: z.array(ReferenceSchema).optional(),
    status: z.enum(['registered', 'partial', 'preliminary', 'final', 'amended', 'corrected', 'cancelled', 'entered-in-error', 'unknown']),
    category: z.array(CodeableConceptSchema).optional(),
    code: CodeableConceptSchema,
    subject: ReferenceSchema.optional(),
    encounter: ReferenceSchema.optional(),
    effectiveDateTime: FhirDateTimeSchema.optional(),
    effectivePeriod: z.object({
        start: FhirDateTimeSchema.optional(),
        end: FhirDateTimeSchema.optional(),
    }).optional(),
    issued: FhirDateTimeSchema.optional(),
    performer: z.array(ReferenceSchema).optional(),
    resultsInterpreter: z.array(ReferenceSchema).optional(),
    specimen: z.array(ReferenceSchema).optional(),
    result: z.array(ReferenceSchema).optional(),
    imagingStudy: z.array(ReferenceSchema).optional(),
    media: z.array(z.object({
        comment: z.string().optional(),
        link: ReferenceSchema,
        extension: z.array(ExtensionSchema).optional(),
        modifierExtension: z.array(ExtensionSchema).optional(),
    })).optional(),
    conclusion: z.string().optional(),
    conclusionCode: z.array(CodeableConceptSchema).optional(),
    presentedForm: z.array(z.object({
        contentType: z.string().optional(),
        language: z.string().optional(),
        data: z.string().optional(),
        url: z.string().optional(),
        size: z.number().optional(),
        hash: z.string().optional(),
        title: z.string().optional(),
        creation: FhirDateTimeSchema.optional(),
    })).optional(),
    extension: z.array(ExtensionSchema).optional(),
    modifierExtension: z.array(ExtensionSchema).optional(),
}).superRefine((data, ctx) => {
    // 1. effective[x] choice element (0..1)
    const effectiveFields = ['effectiveDateTime', 'effectivePeriod'];
    const presentEffective = effectiveFields.filter(f => (data as any)[f] !== undefined);

    if (presentEffective.length > 1) {
        ctx.addIssue({
            code: z.ZodIssueCode.custom,
            message: `DiagnosticReport must contain at most one of effectiveDateTime OR effectivePeriod. Found: ${presentEffective.join(', ')}`,
            path: presentEffective
        });
    }
});

export type DiagnosticReport = z.infer<typeof DiagnosticReportSchema>;
