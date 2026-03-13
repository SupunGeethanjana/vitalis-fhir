import { z } from 'zod';
import { CodeableConceptSchema, ReferenceSchema, ExtensionSchema, MetaSchema, NarrativeSchema, FhirDateTimeSchema, IdentifierSchema } from './common';

/**
 * FHIR R4 MedicationDispense schema.
 * Spec: https://hl7.org/fhir/R4/medicationdispense.html
 * Required: status (1..1), medication[x] (1..1)
 */

export const MedicationDispenseSchema = z.object({
    resourceType: z.literal('MedicationDispense'),
    id: z.string().optional(),
    meta: MetaSchema.optional(),
    text: NarrativeSchema.optional(),
    identifier: z.array(IdentifierSchema).optional(),
    partOf: z.array(ReferenceSchema).optional(),
    status: z.enum(['preparation', 'in-progress', 'cancelled', 'on-hold', 'completed', 'entered-in-error', 'stopped', 'declined', 'unknown']),
    statusReasonCodeableConcept: CodeableConceptSchema.optional(),
    statusReasonReference: ReferenceSchema.optional(),
    category: CodeableConceptSchema.optional(),
    medicationCodeableConcept: CodeableConceptSchema.optional(),
    medicationReference: ReferenceSchema.optional(),
    subject: ReferenceSchema.optional(),
    context: ReferenceSchema.optional(),
    supportingInformation: z.array(ReferenceSchema).optional(),
    performer: z.array(z.object({
        function: CodeableConceptSchema.optional(),
        actor: ReferenceSchema,
    })).optional(),
    location: ReferenceSchema.optional(),
    authorizingPrescription: z.array(ReferenceSchema).optional(),
    type: CodeableConceptSchema.optional(),
    quantity: z.any().optional(),
    daysSupply: z.any().optional(),
    whenPrepared: FhirDateTimeSchema.optional(),
    whenHandedOver: FhirDateTimeSchema.optional(),
    destination: ReferenceSchema.optional(),
    receiver: z.array(ReferenceSchema).optional(),
    note: z.array(z.object({ text: z.string() })).optional(),
    dosageInstruction: z.array(z.any()).optional(),
    substitution: z.object({
        wasSubstituted: z.boolean(),
        type: CodeableConceptSchema.optional(),
        reason: z.array(CodeableConceptSchema).optional(),
        responsibleParty: z.array(ReferenceSchema).optional(),
    }).optional(),
    detectedIssue: z.array(ReferenceSchema).optional(),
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
            message: "MedicationDispense must contain exactly one of medicationCodeableConcept OR medicationReference (none given).",
            path: ["medicationCodeableConcept", "medicationReference"]
        });
    } else if (presentMedication.length > 1) {
        ctx.addIssue({
            code: z.ZodIssueCode.custom,
            message: `MedicationDispense must contain exactly one of medicationCodeableConcept OR medicationReference. Found: ${presentMedication.join(', ')}`,
            path: presentMedication
        });
    }
});

export type MedicationDispense = z.infer<typeof MedicationDispenseSchema>;
