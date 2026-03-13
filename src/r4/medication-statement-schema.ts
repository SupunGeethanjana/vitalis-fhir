import { z } from 'zod';
import { CodeableConceptSchema, ReferenceSchema, ExtensionSchema, MetaSchema, NarrativeSchema, FhirDateTimeSchema, IdentifierSchema } from './common';

/**
 * FHIR R4 MedicationStatement schema.
 * Spec: https://hl7.org/fhir/R4/medicationstatement.html
 * Required: status (1..1), medication[x] (1..1), subject (1..1)
 */

export const MedicationStatementSchema = z.object({
    resourceType: z.literal('MedicationStatement'),
    id: z.string().optional(),
    meta: MetaSchema.optional(),
    text: NarrativeSchema.optional(),
    identifier: z.array(IdentifierSchema).optional(),
    basedOn: z.array(ReferenceSchema).optional(),
    partOf: z.array(ReferenceSchema).optional(),
    status: z.enum(['active', 'completed', 'entered-in-error', 'intended', 'stopped', 'on-hold', 'unknown', 'not-taken']),
    statusReason: z.array(CodeableConceptSchema).optional(),
    category: CodeableConceptSchema.optional(),
    medicationCodeableConcept: CodeableConceptSchema.optional(),
    medicationReference: ReferenceSchema.optional(),
    subject: ReferenceSchema,
    context: ReferenceSchema.optional(),
    effectiveDateTime: FhirDateTimeSchema.optional(),
    effectivePeriod: z.object({ start: FhirDateTimeSchema.optional(), end: FhirDateTimeSchema.optional() }).optional(),
    dateAsserted: FhirDateTimeSchema.optional(),
    informationSource: ReferenceSchema.optional(),
    derivedFrom: z.array(ReferenceSchema).optional(),
    reasonCode: z.array(CodeableConceptSchema).optional(),
    reasonReference: z.array(ReferenceSchema).optional(),
    note: z.array(z.object({ text: z.string() })).optional(),
    dosage: z.array(z.any()).optional(),
    extension: z.array(ExtensionSchema).optional(),
    modifierExtension: z.array(ExtensionSchema).optional(),
}).superRefine((data, ctx) => {
    // 1. medication[x] choice element (1..1)
    const medicationFields = ['medicationCodeableConcept', 'medicationReference'];
    const presentMedication = medicationFields.filter(f => (data as any)[f] !== undefined);

    if (presentMedication.length === 0) {
        ctx.addIssue({
            code: z.ZodIssueCode.custom,
            message: "MedicationStatement must contain exactly one of medicationCodeableConcept OR medicationReference (none given).",
            path: ["medicationCodeableConcept", "medicationReference"]
        });
    } else if (presentMedication.length > 1) {
        ctx.addIssue({
            code: z.ZodIssueCode.custom,
            message: `MedicationStatement must contain exactly one of medicationCodeableConcept OR medicationReference. Found: ${presentMedication.join(', ')}`,
            path: presentMedication
        });
    }

    // 2. effective[x] choice element (0..1)
    const effectiveFields = ['effectiveDateTime', 'effectivePeriod'];
    const presentEffective = effectiveFields.filter(f => (data as any)[f] !== undefined);

    if (presentEffective.length > 1) {
        ctx.addIssue({
            code: z.ZodIssueCode.custom,
            message: `MedicationStatement must contain at most one of effectiveDateTime OR effectivePeriod. Found: ${presentEffective.join(', ')}`,
            path: presentEffective
        });
    }
});

export type MedicationStatement = z.infer<typeof MedicationStatementSchema>;
