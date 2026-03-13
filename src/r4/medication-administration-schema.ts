import { z } from 'zod';
import { CodeableConceptSchema, ReferenceSchema, ExtensionSchema, MetaSchema, NarrativeSchema, FhirDateTimeSchema, IdentifierSchema } from './common';

/**
 * FHIR R4 MedicationAdministration schema.
 * Spec: https://hl7.org/fhir/R4/medicationadministration.html
 * Required: status (1..1), medication[x] (1..1), subject (1..1), effective[x] (1..1)
 */

export const MedicationAdministrationSchema = z.object({
    resourceType: z.literal('MedicationAdministration'),
    id: z.string().optional(),
    meta: MetaSchema.optional(),
    text: NarrativeSchema.optional(),
    identifier: z.array(IdentifierSchema).optional(),
    instantiates: z.array(z.string()).optional(),
    partOf: z.array(ReferenceSchema).optional(),
    status: z.enum(['in-progress', 'not-done', 'on-hold', 'completed', 'entered-in-error', 'stopped', 'unknown']),
    statusReason: z.array(CodeableConceptSchema).optional(),
    category: CodeableConceptSchema.optional(),
    medicationCodeableConcept: CodeableConceptSchema.optional(),
    medicationReference: ReferenceSchema.optional(),
    subject: ReferenceSchema,
    context: ReferenceSchema.optional(),
    supportingInformation: z.array(ReferenceSchema).optional(),
    effectiveDateTime: FhirDateTimeSchema.optional(),
    effectivePeriod: z.object({ start: FhirDateTimeSchema.optional(), end: FhirDateTimeSchema.optional() }).optional(),
    performer: z.array(z.object({
        function: CodeableConceptSchema.optional(),
        actor: ReferenceSchema,
    })).optional(),
    reasonCode: z.array(CodeableConceptSchema).optional(),
    reasonReference: z.array(ReferenceSchema).optional(),
    request: ReferenceSchema.optional(),
    device: z.array(ReferenceSchema).optional(),
    note: z.array(z.object({ text: z.string() })).optional(),
    dosage: z.object({
        text: z.string().optional(),
        site: CodeableConceptSchema.optional(),
        route: CodeableConceptSchema.optional(),
        method: CodeableConceptSchema.optional(),
        dose: z.any().optional(),
        rateRatio: z.any().optional(),
        rateQuantity: z.any().optional(),
    }).optional(),
    eventHistory: z.array(ReferenceSchema).optional(),
    extension: z.array(ExtensionSchema).optional(),
    modifierExtension: z.array(ExtensionSchema).optional(),
}).superRefine((data, ctx) => {
    // 1. medication[x] choice element (1..1)
    const medicationFields = ['medicationCodeableConcept', 'medicationReference'];
    const presentMedication = medicationFields.filter(f => (data as any)[f] !== undefined);

    if (presentMedication.length === 0) {
        ctx.addIssue({
            code: z.ZodIssueCode.custom,
            message: "MedicationAdministration must contain exactly one of medicationCodeableConcept OR medicationReference (none given).",
            path: ["medicationCodeableConcept", "medicationReference"]
        });
    } else if (presentMedication.length > 1) {
        ctx.addIssue({
            code: z.ZodIssueCode.custom,
            message: `MedicationAdministration must contain exactly one of medicationCodeableConcept OR medicationReference. Found: ${presentMedication.join(', ')}`,
            path: presentMedication
        });
    }

    // 2. effective[x] choice element (1..1)
    const effectiveFields = ['effectiveDateTime', 'effectivePeriod'];
    const presentEffective = effectiveFields.filter(f => (data as any)[f] !== undefined);

    if (presentEffective.length === 0) {
        ctx.addIssue({
            code: z.ZodIssueCode.custom,
            message: "MedicationAdministration must contain exactly one of effectiveDateTime OR effectivePeriod (none given).",
            path: ["effectiveDateTime", "effectivePeriod"]
        });
    } else if (presentEffective.length > 1) {
        ctx.addIssue({
            code: z.ZodIssueCode.custom,
            message: `MedicationAdministration must contain exactly one of effectiveDateTime OR effectivePeriod. Found: ${presentEffective.join(', ')}`,
            path: presentEffective
        });
    }
});

export type MedicationAdministration = z.infer<typeof MedicationAdministrationSchema>;
