import { z } from 'zod';
import { CodeableConceptSchema, ReferenceSchema, ExtensionSchema, MetaSchema, NarrativeSchema, IdentifierSchema } from './common';

/**
 * FHIR R4 Coverage schema.
 * Spec: https://hl7.org/fhir/R4/coverage.html
 * Required: status (1..1), beneficiary (1..1)
 */

export const CoverageSchema = z.object({
    resourceType: z.literal('Coverage'),
    id: z.string().optional(),
    meta: MetaSchema.optional(),
    text: NarrativeSchema.optional(),
    identifier: z.array(IdentifierSchema).optional(),
    status: z.enum(['active', 'cancelled', 'draft', 'entered-in-error']),
    type: CodeableConceptSchema.optional(),
    policyHolder: ReferenceSchema.optional(),
    subscriber: ReferenceSchema.optional(),
    subscriberId: z.string().optional(),
    beneficiary: ReferenceSchema,
    dependent: z.string().optional(),
    relationship: CodeableConceptSchema.optional(),
    period: z.object({ start: z.string().optional(), end: z.string().optional() }).optional(),
    payor: z.array(ReferenceSchema),
    class: z.array(z.object({
        type: CodeableConceptSchema,
        value: z.string(),
        name: z.string().optional(),
    })).optional(),
    order: z.number().int().positive().optional(),
    network: z.string().optional(),
    costToBeneficiary: z.array(z.object({
        type: CodeableConceptSchema.optional(),
        valueQuantity: z.any().optional(),
        valueMoney: z.any().optional(),
        exception: z.array(z.object({
            type: CodeableConceptSchema,
            period: z.any().optional(),
        })).optional(),
    })).optional(),
    subrogation: z.boolean().optional(),
    contract: z.array(ReferenceSchema).optional(),
    extension: z.array(ExtensionSchema).optional(),
    modifierExtension: z.array(ExtensionSchema).optional(),
});

export type Coverage = z.infer<typeof CoverageSchema>;
