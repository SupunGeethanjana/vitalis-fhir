import { z } from 'zod';
import { CodeableConceptSchema, ReferenceSchema, ExtensionSchema, MetaSchema, NarrativeSchema, FhirDateSchema, IdentifierSchema } from './common';

/**
 * FHIR R4 Practitioner schema.
 * Spec: https://hl7.org/fhir/R4/practitioner.html
 */

const HumanNameSchema = z.object({
    use: z.enum(['usual', 'official', 'temp', 'nickname', 'anonymous', 'old', 'maiden']).optional(),
    text: z.string().optional(),
    family: z.string().optional(),
    given: z.array(z.string()).optional(),
    prefix: z.array(z.string()).optional(),
    suffix: z.array(z.string()).optional(),
    extension: z.array(ExtensionSchema).optional(),
});

const ContactPointSchema = z.object({
    system: z.enum(['phone', 'fax', 'email', 'pager', 'url', 'sms', 'other']).optional(),
    value: z.string().optional(),
    use: z.enum(['home', 'work', 'temp', 'old', 'mobile']).optional(),
    extension: z.array(ExtensionSchema).optional(),
});

const AddressSchema = z.object({
    use: z.enum(['home', 'work', 'temp', 'old', 'billing']).optional(),
    type: z.enum(['postal', 'physical', 'both']).optional(),
    text: z.string().optional(),
    line: z.array(z.string()).optional(),
    city: z.string().optional(),
    state: z.string().optional(),
    postalCode: z.string().optional(),
    country: z.string().optional(),
    extension: z.array(ExtensionSchema).optional(),
});

export const PractitionerSchema = z.object({
    resourceType: z.literal('Practitioner'),
    id: z.string().optional(),
    meta: MetaSchema.optional(),
    text: NarrativeSchema.optional(),
    identifier: z.array(IdentifierSchema).optional(),
    active: z.boolean().optional(),
    name: z.array(HumanNameSchema).optional(),
    telecom: z.array(ContactPointSchema).optional(),
    address: z.array(AddressSchema).optional(),
    gender: z.enum(['male', 'female', 'other', 'unknown']).optional(),
    birthDate: FhirDateSchema.optional(),
    qualification: z.array(z.object({
        identifier: z.array(IdentifierSchema).optional(),
        code: CodeableConceptSchema,
        period: z.object({ start: z.string().optional(), end: z.string().optional() }).optional(),
        issuer: ReferenceSchema.optional(),
        extension: z.array(ExtensionSchema).optional(),
        modifierExtension: z.array(ExtensionSchema).optional(),
    })).optional(),
    communication: z.array(CodeableConceptSchema).optional(),
    extension: z.array(ExtensionSchema).optional(),
    modifierExtension: z.array(ExtensionSchema).optional(),
});

export type Practitioner = z.infer<typeof PractitionerSchema>;
