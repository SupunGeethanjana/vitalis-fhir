import { z } from 'zod';
import { CodeableConceptSchema, ReferenceSchema, ExtensionSchema, MetaSchema, NarrativeSchema, FhirDateTimeSchema, IdentifierSchema } from './common';

/**
 * FHIR R4 Composition schema (SOAP Notes backbone).
 * Spec: https://hl7.org/fhir/R4/composition.html
 * Required: status (1..1), type (1..1), subject (1..1), date (1..1), author[1..*], title (1..1)
 */

const CompositionSectionSchema: z.ZodType<any> = z.lazy(() => z.object({
    title: z.string().optional(),
    code: CodeableConceptSchema.optional(),
    author: z.array(ReferenceSchema).optional(),
    focus: ReferenceSchema.optional(),
    text: z.object({ status: z.string(), div: z.string() }).optional(),
    mode: z.enum(['working', 'snapshot', 'changes']).optional(),
    orderedBy: CodeableConceptSchema.optional(),
    entry: z.array(ReferenceSchema).optional(),
    emptyReason: CodeableConceptSchema.optional(),
    section: z.array(CompositionSectionSchema).optional(),
    extension: z.array(ExtensionSchema).optional(),
    modifierExtension: z.array(ExtensionSchema).optional(),
}));

export const CompositionSchema = z.object({
    resourceType: z.literal('Composition'),
    id: z.string().optional(),
    meta: MetaSchema.optional(),
    text: NarrativeSchema.optional(),
    identifier: IdentifierSchema.optional(),
    status: z.enum(['preliminary', 'final', 'amended', 'entered-in-error']),
    type: CodeableConceptSchema,
    category: z.array(CodeableConceptSchema).optional(),
    subject: ReferenceSchema,
    encounter: ReferenceSchema.optional(),
    date: FhirDateTimeSchema,
    author: z.array(ReferenceSchema).min(1),
    title: z.string(),
    confidentiality: z.string().optional(),
    attester: z.array(z.object({
        mode: z.enum(['personal', 'professional', 'legal', 'official']),
        time: FhirDateTimeSchema.optional(),
        party: ReferenceSchema.optional(),
        extension: z.array(ExtensionSchema).optional(),
        modifierExtension: z.array(ExtensionSchema).optional(),
    })).optional(),
    custodian: ReferenceSchema.optional(),
    relatesTo: z.array(z.object({
        code: z.enum(['replaces', 'transforms', 'signs', 'appends']),
        targetIdentifier: IdentifierSchema.optional(),
        targetReference: ReferenceSchema.optional(),
    })).optional(),
    event: z.array(z.object({
        code: z.array(CodeableConceptSchema).optional(),
        period: z.object({ start: FhirDateTimeSchema.optional(), end: FhirDateTimeSchema.optional() }).optional(),
        detail: z.array(ReferenceSchema).optional(),
    })).optional(),
    section: z.array(CompositionSectionSchema).optional(),
    extension: z.array(ExtensionSchema).optional(),
    modifierExtension: z.array(ExtensionSchema).optional(),
});

export type Composition = z.infer<typeof CompositionSchema>;
