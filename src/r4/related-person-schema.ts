import { z } from 'zod';
import { CodeableConceptSchema, ReferenceSchema, ExtensionSchema, MetaSchema, NarrativeSchema, FhirDateSchema, IdentifierSchema } from './common';

/**
 * FHIR R4 RelatedPerson schema.
 * Spec: https://hl7.org/fhir/R4/relatedperson.html
 * Required: patient (1..1)
 */

export const RelatedPersonSchema = z.object({
    resourceType: z.literal('RelatedPerson'),
    id: z.string().optional(),
    meta: MetaSchema.optional(),
    text: NarrativeSchema.optional(),
    identifier: z.array(IdentifierSchema).optional(),
    active: z.boolean().optional(),
    patient: ReferenceSchema,
    relationship: z.array(CodeableConceptSchema).optional(),
    name: z.array(z.object({
        use: z.enum(['usual', 'official', 'temp', 'nickname', 'anonymous', 'old', 'maiden']).optional(),
        text: z.string().optional(),
        family: z.string().optional(),
        given: z.array(z.string()).optional(),
        prefix: z.array(z.string()).optional(),
        suffix: z.array(z.string()).optional(),
        extension: z.array(ExtensionSchema).optional(),
    })).optional(),
    telecom: z.array(z.object({
        system: z.enum(['phone', 'fax', 'email', 'pager', 'url', 'sms', 'other']).optional(),
        value: z.string().optional(),
        use: z.enum(['home', 'work', 'temp', 'old', 'mobile']).optional(),
        extension: z.array(ExtensionSchema).optional(),
    })).optional(),
    gender: z.enum(['male', 'female', 'other', 'unknown']).optional(),
    birthDate: FhirDateSchema.optional(),
    address: z.array(z.object({
        use: z.enum(['home', 'work', 'temp', 'old', 'billing']).optional(),
        text: z.string().optional(),
        line: z.array(z.string()).optional(),
        city: z.string().optional(),
        state: z.string().optional(),
        postalCode: z.string().optional(),
        country: z.string().optional(),
        extension: z.array(ExtensionSchema).optional(),
    })).optional(),
    period: z.object({
        start: z.string().optional(),
        end: z.string().optional(),
    }).optional(),
    communication: z.array(z.object({
        language: CodeableConceptSchema,
        preferred: z.boolean().optional(),
    })).optional(),
    extension: z.array(ExtensionSchema).optional(),
    modifierExtension: z.array(ExtensionSchema).optional(),
});

export type RelatedPerson = z.infer<typeof RelatedPersonSchema>;
