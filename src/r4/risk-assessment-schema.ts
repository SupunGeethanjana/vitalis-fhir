import { z } from 'zod';
import { CodeableConceptSchema, ReferenceSchema, ExtensionSchema, MetaSchema, NarrativeSchema, FhirDateTimeSchema, IdentifierSchema } from './common';

/**
 * FHIR R4 RiskAssessment schema.
 * Spec: https://hl7.org/fhir/R4/riskassessment.html
 * Required: status (1..1), subject (1..1)
 */

export const RiskAssessmentSchema = z.object({
    resourceType: z.literal('RiskAssessment'),
    id: z.string().optional(),
    meta: MetaSchema.optional(),
    text: NarrativeSchema.optional(),
    identifier: z.array(IdentifierSchema).optional(),
    basedOn: ReferenceSchema.optional(),
    parent: ReferenceSchema.optional(),
    status: z.enum(['registered', 'preliminary', 'final', 'amended', 'corrected', 'cancelled', 'entered-in-error', 'unknown']),
    method: CodeableConceptSchema.optional(),
    code: CodeableConceptSchema.optional(),
    subject: ReferenceSchema,
    encounter: ReferenceSchema.optional(),
    occurrenceDateTime: FhirDateTimeSchema.optional(),
    occurrencePeriod: z.object({
        start: FhirDateTimeSchema.optional(),
        end: FhirDateTimeSchema.optional(),
    }).optional(),
    condition: ReferenceSchema.optional(),
    performer: ReferenceSchema.optional(),
    reasonCode: z.array(CodeableConceptSchema).optional(),
    reasonReference: z.array(ReferenceSchema).optional(),
    basis: z.array(ReferenceSchema).optional(),
    prediction: z.array(z.object({
        outcome: CodeableConceptSchema.optional(),
        probabilityDecimal: z.number().optional(),
        probabilityRange: z.any().optional(),
        qualitativeRisk: CodeableConceptSchema.optional(),
        relativeRisk: z.number().optional(),
        whenPeriod: z.any().optional(),
        whenRange: z.any().optional(),
        rationale: z.string().optional(),
        extension: z.array(ExtensionSchema).optional(),
        modifierExtension: z.array(ExtensionSchema).optional(),
    })).optional(),
    mitigation: z.string().optional(),
    note: z.array(z.object({ text: z.string() })).optional(),
    extension: z.array(ExtensionSchema).optional(),
    modifierExtension: z.array(ExtensionSchema).optional(),
});

export type RiskAssessment = z.infer<typeof RiskAssessmentSchema>;
