import { z } from 'zod';
import { CodeableConceptSchema, ReferenceSchema, ExtensionSchema, MetaSchema, NarrativeSchema, FhirDateTimeSchema, IdentifierSchema } from './common';

/**
 * FHIR R4 ServiceRequest schema.
 * Spec: https://hl7.org/fhir/R4/servicerequest.html
 * Required: status (1..1), intent (1..1), subject (1..1)
 */

export const ServiceRequestSchema = z.object({
    resourceType: z.literal('ServiceRequest'),
    id: z.string().optional(),
    meta: MetaSchema.optional(),
    text: NarrativeSchema.optional(),
    identifier: z.array(IdentifierSchema).optional(),
    instantiatesCanonical: z.array(z.string()).optional(),
    instantiatesUri: z.array(z.string()).optional(),
    basedOn: z.array(ReferenceSchema).optional(),
    replaces: z.array(ReferenceSchema).optional(),
    requisition: IdentifierSchema.optional(),
    status: z.enum(['draft', 'active', 'on-hold', 'revoked', 'completed', 'entered-in-error', 'unknown']),
    intent: z.enum(['proposal', 'plan', 'directive', 'order', 'original-order', 'reflex-order', 'filler-order', 'instance-order', 'option']),
    category: z.array(CodeableConceptSchema).optional(),
    priority: z.enum(['routine', 'urgent', 'asap', 'stat']).optional(),
    doNotPerform: z.boolean().optional(),
    code: CodeableConceptSchema.optional(),
    orderDetail: z.array(CodeableConceptSchema).optional(),
    quantityQuantity: z.any().optional(),
    quantityRatio: z.any().optional(),
    quantityRange: z.any().optional(),
    subject: ReferenceSchema,
    encounter: ReferenceSchema.optional(),
    occurrenceDateTime: FhirDateTimeSchema.optional(),
    occurrencePeriod: z.any().optional(),
    occurrenceTiming: z.any().optional(),
    asNeededBoolean: z.boolean().optional(),
    asNeededCodeableConcept: CodeableConceptSchema.optional(),
    authoredOn: FhirDateTimeSchema.optional(),
    requester: ReferenceSchema.optional(),
    performerType: CodeableConceptSchema.optional(),
    performer: z.array(ReferenceSchema).optional(),
    locationCode: z.array(CodeableConceptSchema).optional(),
    locationReference: z.array(ReferenceSchema).optional(),
    reasonCode: z.array(CodeableConceptSchema).optional(),
    reasonReference: z.array(ReferenceSchema).optional(),
    insurance: z.array(ReferenceSchema).optional(),
    supportingInfo: z.array(ReferenceSchema).optional(),
    specimen: z.array(ReferenceSchema).optional(),
    bodySite: z.array(CodeableConceptSchema).optional(),
    note: z.array(z.object({ text: z.string() })).optional(),
    patientInstruction: z.string().optional(),
    relevantHistory: z.array(ReferenceSchema).optional(),
    extension: z.array(ExtensionSchema).optional(),
    modifierExtension: z.array(ExtensionSchema).optional(),
}).superRefine((data, ctx) => {
    // 1. occurrence[x] choice element (0..1)
    const occurrenceFields = ['occurrenceDateTime', 'occurrencePeriod', 'occurrenceTiming'];
    const presentOccurrence = occurrenceFields.filter(f => (data as any)[f] !== undefined);
    if (presentOccurrence.length > 1) {
        ctx.addIssue({
            code: z.ZodIssueCode.custom,
            message: `ServiceRequest must contain at most one of occurrenceDateTime, occurrencePeriod, OR occurrenceTiming. Found: ${presentOccurrence.join(', ')}`,
            path: presentOccurrence
        });
    }

    // 2. asNeeded[x] choice element (0..1)
    const asNeededFields = ['asNeededBoolean', 'asNeededCodeableConcept'];
    const presentAsNeeded = asNeededFields.filter(f => (data as any)[f] !== undefined);
    if (presentAsNeeded.length > 1) {
        ctx.addIssue({
            code: z.ZodIssueCode.custom,
            message: `ServiceRequest must contain at most one of asNeededBoolean OR asNeededCodeableConcept. Found: ${presentAsNeeded.join(', ')}`,
            path: presentAsNeeded
        });
    }

    // 3. quantity[x] choice element (0..1)
    const quantityFields = ['quantityQuantity', 'quantityRatio', 'quantityRange'];
    const presentQuantity = quantityFields.filter(f => (data as any)[f] !== undefined);
    if (presentQuantity.length > 1) {
        ctx.addIssue({
            code: z.ZodIssueCode.custom,
            message: `ServiceRequest must contain at most one of quantityQuantity, quantityRatio, OR quantityRange. Found: ${presentQuantity.join(', ')}`,
            path: presentQuantity
        });
    }
});

export type ServiceRequest = z.infer<typeof ServiceRequestSchema>;
