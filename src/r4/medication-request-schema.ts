import { z } from 'zod';
import { CodeableConceptSchema, ReferenceSchema, ExtensionSchema, MetaSchema, NarrativeSchema, FhirDateTimeSchema, IdentifierSchema, PeriodSchema } from './common';

/**
 * FHIR R4 MedicationRequest schema.
 * Spec: https://hl7.org/fhir/R4/medicationrequest.html
 * Required: status (1..1), intent (1..1), medication[x] (1..1), subject (1..1)
 */

const TimingSchema = z.object({
    event: z.array(FhirDateTimeSchema).optional(),
    repeat: z.any().optional(),
    code: CodeableConceptSchema.optional(),
});

const DosageSchema = z.object({
    sequence: z.number().optional(),
    text: z.string().optional(),
    additionalInstruction: z.array(CodeableConceptSchema).optional(),
    patientInstruction: z.string().optional(),
    timing: TimingSchema.optional(),
    asNeededBoolean: z.boolean().optional(),
    asNeededCodeableConcept: CodeableConceptSchema.optional(),
    site: CodeableConceptSchema.optional(),
    route: CodeableConceptSchema.optional(),
    method: CodeableConceptSchema.optional(),
    doseAndRate: z.array(z.object({
        type: CodeableConceptSchema.optional(),
        doseQuantity: z.any().optional(),
        doseRange: z.any().optional(),
        rateRatio: z.any().optional(),
        rateRange: z.any().optional(),
        rateQuantity: z.any().optional(),
    })).optional(),
    maxDosePerPeriod: z.any().optional(),
    maxDosePerAdministration: z.any().optional(),
    maxDosePerLifetime: z.any().optional(),
});

const SimpleQuantitySchema = z.object({
    value: z.number().optional(),
    unit: z.string().optional(),
    system: z.string().optional(),
    code: z.string().optional(),
});

const DispenseRequestSchema = z.object({
    initialFill: z.object({
        quantity: SimpleQuantitySchema.optional(),
        duration: z.any().optional(),
    }).optional(),
    dispenseInterval: z.any().optional(),
    validityPeriod: PeriodSchema.optional(),
    numberOfRepeatsAllowed: z.number().optional(),
    quantity: SimpleQuantitySchema.optional(),
    expectedSupplyDuration: z.any().optional(),
    dispenser: ReferenceSchema.optional(),
});

const SubstitutionSchema = z.object({
    allowedBoolean: z.boolean().optional(),
    allowedCodeableConcept: CodeableConceptSchema.optional(),
    reason: CodeableConceptSchema.optional(),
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
    basedOn: z.array(ReferenceSchema).optional(),
    priorPrescription: ReferenceSchema.optional(),
    groupIdentifier: IdentifierSchema.optional(),
    status: z.enum(['active', 'on-hold', 'cancelled', 'completed', 'entered-in-error', 'stopped', 'draft', 'unknown']),
    statusReason: CodeableConceptSchema.optional(),
    intent: z.enum(['proposal', 'plan', 'order', 'original-order', 'reflex-order', 'filler-order', 'instance-order', 'option']),
    category: z.array(CodeableConceptSchema).optional(),
    priority: z.enum(['routine', 'urgent', 'asap', 'stat']).optional(),
    doNotPerform: z.boolean().optional(),
    
    // R4 Choice Element: medication[x] (1..1)
    medicationCodeableConcept: CodeableConceptSchema.optional(),
    medicationReference: ReferenceSchema.optional(),
    
    subject: ReferenceSchema,
    encounter: ReferenceSchema.optional(),
    supportingInformation: z.array(ReferenceSchema).optional(),
    authoredOn: FhirDateTimeSchema.optional(),
    requester: ReferenceSchema.optional(),
    performer: ReferenceSchema.optional(),
    performerType: CodeableConceptSchema.optional(),
    recorder: ReferenceSchema.optional(),
    reasonCode: z.array(CodeableConceptSchema).optional(),
    reasonReference: z.array(ReferenceSchema).optional(),
    courseOfTherapyType: CodeableConceptSchema.optional(),
    insurance: z.array(ReferenceSchema).optional(),
    note: z.array(z.any()).optional(),
    
    dosageInstruction: z.array(DosageSchema).optional(),
    dispenseRequest: DispenseRequestSchema.optional(),
    substitution: SubstitutionSchema.optional(),
    eventHistory: z.array(ReferenceSchema).optional(),
    
    // Extensions
    extension: z.array(ExtensionSchema).optional(),
    modifierExtension: z.array(ExtensionSchema).optional(),
}).superRefine((data, ctx) => {
    // medication[x] choice element (1..1)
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
