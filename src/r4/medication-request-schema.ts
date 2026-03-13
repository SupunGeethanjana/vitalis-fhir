import { z } from 'zod';
import { CodeableConceptSchema, ReferenceSchema, ExtensionSchema, MetaSchema, NarrativeSchema, FhirDateTimeSchema, IdentifierSchema } from './common';

/**
 * FHIR R4 MedicationRequest schema.
 * Spec: https://hl7.org/fhir/R4/medicationrequest.html
 * Required: status (1..1), intent (1..1), medication[x] (1..1), subject (1..1)
 */

const DosageSchema = z.object({
    text: z.string().optional(),
    timing: z.any().optional(),
    route: CodeableConceptSchema.optional(),
    doseAndRate: z.array(z.any()).optional(),
    extension: z.array(ExtensionSchema).optional(),
    modifierExtension: z.array(ExtensionSchema).optional(),
});

/**
 * Zod schema for validating FHIR R4 MedicationRequest resources.
 */
export const MedicationRequestSchema = z.object({
    resourceType: z.literal('MedicationRequest'),
    id: z.string().optional(),
    meta: MetaSchema.optional(),
    text: NarrativeSchema.optional(),
    identifier: z.array(IdentifierSchema).optional(),
    status: z.enum(['active', 'on-hold', 'cancelled', 'completed', 'entered-in-error', 'stopped', 'draft', 'unknown']),
    intent: z.enum(['proposal', 'plan', 'order', 'original-order', 'reflex-order', 'filler-order', 'instance-order', 'option']),
    medicationCodeableConcept: CodeableConceptSchema.optional(),
    medicationReference: ReferenceSchema.optional(),
    subject: ReferenceSchema,
    encounter: ReferenceSchema.optional(),
    authoredOn: FhirDateTimeSchema.optional(),
    requester: ReferenceSchema.optional(),
    dosageInstruction: z.array(DosageSchema).optional(),
    extension: z.array(ExtensionSchema).optional(),
    modifierExtension: z.array(ExtensionSchema).optional(),
}).superRefine((data, ctx) => {
    // 1. medication[x] choice element (1..1)
    const medicationFields = ['medicationCodeableConcept', 'medicationReference'];
    const presentMedication = medicationFields.filter(f => (data as any)[f] !== undefined);

    if (presentMedication.length === 0) {
        ctx.addIssue({
            code: z.ZodIssueCode.custom,
            message: "MedicationRequest must contain exactly one of medicationCodeableConcept OR medicationReference (none given).",
            path: ["medicationCodeableConcept", "medicationReference"]
        });
    } else if (presentMedication.length > 1) {
        ctx.addIssue({
            code: z.ZodIssueCode.custom,
            message: `MedicationRequest must contain exactly one of medicationCodeableConcept OR medicationReference. Found: ${presentMedication.join(', ')}`,
            path: presentMedication
        });
    }
});

/**
 * TypeScript type inferred from the MedicationRequest schema.
 */
export type MedicationRequest = z.infer<typeof MedicationRequestSchema>;
