import { z } from 'zod';
import { CodeableConceptSchema, ReferenceSchema, ExtensionSchema, MetaSchema, NarrativeSchema, FhirDateTimeSchema, IdentifierSchema } from './common';

/**
 * FHIR R4 CarePlan schema.
 * Spec: https://hl7.org/fhir/R4/careplan.html
 * Required: status (1..1), intent (1..1), subject (1..1)
 */

export const CarePlanSchema = z.object({
    resourceType: z.literal('CarePlan'),
    id: z.string().optional(),
    meta: MetaSchema.optional(),
    text: NarrativeSchema.optional(),
    identifier: z.array(IdentifierSchema).optional(),
    instantiatesCanonical: z.array(z.string()).optional(),
    instantiatesUri: z.array(z.string()).optional(),
    basedOn: z.array(ReferenceSchema).optional(),
    replaces: z.array(ReferenceSchema).optional(),
    partOf: z.array(ReferenceSchema).optional(),
    status: z.enum(['draft', 'active', 'on-hold', 'revoked', 'completed', 'entered-in-error', 'unknown']),
    intent: z.enum(['proposal', 'plan', 'order', 'option']),
    category: z.array(CodeableConceptSchema).optional(),
    title: z.string().optional(),
    description: z.string().optional(),
    subject: ReferenceSchema,
    encounter: ReferenceSchema.optional(),
    period: z.object({ start: FhirDateTimeSchema.optional(), end: FhirDateTimeSchema.optional() }).optional(),
    created: FhirDateTimeSchema.optional(),
    author: ReferenceSchema.optional(),
    contributor: z.array(ReferenceSchema).optional(),
    careTeam: z.array(ReferenceSchema).optional(),
    addresses: z.array(ReferenceSchema).optional(),
    supportingInfo: z.array(ReferenceSchema).optional(),
    goal: z.array(ReferenceSchema).optional(),
    activity: z.array(z.object({
        outcomeCodeableConcept: z.array(CodeableConceptSchema).optional(),
        outcomeReference: z.array(ReferenceSchema).optional(),
        detail: z.object({
            kind: z.enum(['Appointment', 'CommunicationRequest', 'DeviceRequest', 'MedicationRequest', 'NutritionOrder', 'ServiceRequest', 'Task', 'VisionPrescription']).optional(),
            instantiatesCanonical: z.array(z.string()).optional(),
            instantiatesUri: z.array(z.string()).optional(),
            code: CodeableConceptSchema.optional(),
            reasonCode: z.array(CodeableConceptSchema).optional(),
            reasonReference: z.array(ReferenceSchema).optional(),
            goal: z.array(ReferenceSchema).optional(),
            status: z.enum(['not-started', 'scheduled', 'in-progress', 'on-hold', 'completed', 'cancelled', 'entered-in-error', 'unknown']),
            statusReason: CodeableConceptSchema.optional(),
            doNotPerform: z.boolean().optional(),
            scheduledTiming: z.any().optional(),
            scheduledPeriod: z.any().optional(),
            scheduledString: z.string().optional(),
            location: ReferenceSchema.optional(),
            performer: z.array(ReferenceSchema).optional(),
            productCodeableConcept: CodeableConceptSchema.optional(),
            productReference: ReferenceSchema.optional(),
            dailyAmount: z.any().optional(),
            quantity: z.any().optional(),
            description: z.string().optional(),
            extension: z.array(ExtensionSchema).optional(),
            modifierExtension: z.array(ExtensionSchema).optional(),
        }).optional(),
        extension: z.array(ExtensionSchema).optional(),
        modifierExtension: z.array(ExtensionSchema).optional(),
    })).optional(),
    note: z.array(z.object({ text: z.string() })).optional(),
    extension: z.array(ExtensionSchema).optional(),
    modifierExtension: z.array(ExtensionSchema).optional(),
}).superRefine((data, ctx) => {
    if (data.activity) {
        data.activity.forEach((act, idx) => {
            if (act.detail) {
                // 1. scheduled[x] (0..1)
                const scheduledFields = ['scheduledTiming', 'scheduledPeriod', 'scheduledString'];
                const presentScheduled = scheduledFields.filter(f => (act.detail as any)[f] !== undefined);
                if (presentScheduled.length > 1) {
                    ctx.addIssue({
                        code: z.ZodIssueCode.custom,
                        message: `CarePlan activity.detail must contain at most one of scheduledTiming, scheduledPeriod, OR scheduledString. Found: ${presentScheduled.join(', ')}`,
                        path: ['activity', idx, 'detail', ...presentScheduled]
                    });
                }

                // 2. product[x] (0..1)
                const productFields = ['productCodeableConcept', 'productReference'];
                const presentProduct = productFields.filter(f => (act.detail as any)[f] !== undefined);
                if (presentProduct.length > 1) {
                    ctx.addIssue({
                        code: z.ZodIssueCode.custom,
                        message: `CarePlan activity.detail must contain at most one of productCodeableConcept OR productReference. Found: ${presentProduct.join(', ')}`,
                        path: ['activity', idx, 'detail', ...presentProduct]
                    });
                }
            }
        });
    }
});

export type CarePlan = z.infer<typeof CarePlanSchema>;
