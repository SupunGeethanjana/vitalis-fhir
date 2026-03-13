import { z } from 'zod';
import { CodeableConceptSchema, ReferenceSchema, ExtensionSchema, MetaSchema, NarrativeSchema, IdentifierSchema, FhirDateSchema } from './common';

/**
 * FHIR R4 Goal schema.
 * Spec: https://hl7.org/fhir/R4/goal.html
 * Required: lifecycleStatus (1..1), subject (1..1)
 */

export const GoalSchema = z.object({
    resourceType: z.literal('Goal'),
    id: z.string().optional(),
    meta: MetaSchema.optional(),
    text: NarrativeSchema.optional(),
    identifier: z.array(IdentifierSchema).optional(),
    lifecycleStatus: z.enum(['proposed', 'planned', 'accepted', 'active', 'on-hold', 'completed', 'cancelled', 'entered-in-error', 'rejected']),
    achievementStatus: CodeableConceptSchema.optional(),
    category: z.array(CodeableConceptSchema).optional(),
    priority: CodeableConceptSchema.optional(),
    description: CodeableConceptSchema,
    subject: ReferenceSchema,
    startDate: FhirDateSchema.optional(),
    startCodeableConcept: CodeableConceptSchema.optional(),
    target: z.array(z.object({
        measure: CodeableConceptSchema.optional(),
        detailQuantity: z.any().optional(),
        detailRange: z.any().optional(),
        detailCodeableConcept: CodeableConceptSchema.optional(),
        detailString: z.string().optional(),
        detailBoolean: z.boolean().optional(),
        detailInteger: z.number().int().optional(),
        detailRatio: z.any().optional(),
        dueDate: FhirDateSchema.optional(),
        dueDuration: z.any().optional(),
        extension: z.array(ExtensionSchema).optional(),
        modifierExtension: z.array(ExtensionSchema).optional(),
    })).optional(),
    statusDate: FhirDateSchema.optional(),
    statusReason: z.string().optional(),
    expressedBy: ReferenceSchema.optional(),
    addresses: z.array(ReferenceSchema).optional(),
    note: z.array(z.object({ text: z.string() })).optional(),
    outcomeCode: z.array(CodeableConceptSchema).optional(),
    outcomeReference: z.array(ReferenceSchema).optional(),
    extension: z.array(ExtensionSchema).optional(),
    modifierExtension: z.array(ExtensionSchema).optional(),
});

export type Goal = z.infer<typeof GoalSchema>;
