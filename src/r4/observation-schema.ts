import { z } from 'zod';
import { CodeableConceptSchema, ReferenceSchema, ExtensionSchema, MetaSchema, NarrativeSchema, FhirDateTimeSchema, IdentifierSchema } from './common';

/**
 * FHIR R4 Observation schema.
 * Spec: https://hl7.org/fhir/R4/observation.html
 * Required: status (1..1), code (1..1)
 */

const QuantitySchema = z.object({
    value: z.number().optional(),
    comparator: z.string().optional(),
    unit: z.string().optional(),
    system: z.string().optional(),
    code: z.string().optional(),
    extension: z.array(ExtensionSchema).optional(),
    modifierExtension: z.array(ExtensionSchema).optional(),
});

const ObservationComponentSchema = z.object({
    code: CodeableConceptSchema,
    valueQuantity: QuantitySchema.optional(),
    valueString: z.string().optional(),
    valueCodeableConcept: CodeableConceptSchema.optional(),
    interpretation: z.array(CodeableConceptSchema).optional(),
});

/**
 * Zod schema for validating FHIR R4 Observation resources.
 */
export const ObservationSchema = z.object({
    resourceType: z.literal('Observation'),
    id: z.string().optional(),
    meta: MetaSchema.optional(),
    text: NarrativeSchema.optional(),
    identifier: z.array(IdentifierSchema).optional(),
    status: z.enum(['registered', 'preliminary', 'final', 'amended', 'corrected', 'cancelled', 'entered-in-error', 'unknown']),
    category: z.array(CodeableConceptSchema).optional(),
    code: CodeableConceptSchema,
    subject: ReferenceSchema.optional(),
    encounter: ReferenceSchema.optional(),
    effectiveDateTime: FhirDateTimeSchema.optional(),
    valueQuantity: QuantitySchema.optional(),
    valueCodeableConcept: CodeableConceptSchema.optional(),
    valueString: z.string().optional(),
    valueBoolean: z.boolean().optional(),
    interpretation: z.array(CodeableConceptSchema).optional(),
    bodySite: CodeableConceptSchema.optional(),
    note: z.array(z.object({ text: z.string() })).optional(),
    component: z.array(ObservationComponentSchema).optional(),
    dataAbsentReason: CodeableConceptSchema.optional(),
    extension: z.array(ExtensionSchema).optional(),
    modifierExtension: z.array(ExtensionSchema).optional(),
}).superRefine((data, ctx) => {
    // 1. value[x] choice element (0..1)
    const valueFields = ['valueQuantity', 'valueCodeableConcept', 'valueString', 'valueBoolean'];
    const presentValue = valueFields.filter(f => (data as any)[f] !== undefined);
    
    if (presentValue.length > 1) {
        ctx.addIssue({
            code: z.ZodIssueCode.custom,
            message: `Observation must contain at most one value[x] field. Found: ${presentValue.join(', ')}`,
            path: presentValue
        });
    }

    // 2. effective[x] choice element (0..1) - Note: Encounter sometimes has multiple but Observation usually had 0..1 in basics
    // For now we check the optional choice elements if more are added later.
});

/**
 * TypeScript type inferred from the Observation schema.
 */
export type Observation = z.infer<typeof ObservationSchema>;
