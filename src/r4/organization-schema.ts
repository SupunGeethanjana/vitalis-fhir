import { z } from 'zod';
import { CodeableConceptSchema, ReferenceSchema, ExtensionSchema, MetaSchema, NarrativeSchema, IdentifierSchema } from './common';

/**
 * FHIR R4 Organization schema.
 * Spec: https://hl7.org/fhir/R4/organization.html
 */

export const OrganizationSchema = z.object({
    resourceType: z.literal('Organization'),
    id: z.string().optional(),
    meta: MetaSchema.optional(),
    text: NarrativeSchema.optional(),
    identifier: z.array(IdentifierSchema).optional(),
    active: z.boolean().optional(),
    type: z.array(CodeableConceptSchema).optional(),
    name: z.string().optional(),
    alias: z.array(z.string()).optional(),
    telecom: z.array(z.object({
        system: z.enum(['phone', 'fax', 'email', 'pager', 'url', 'sms', 'other']).optional(),
        value: z.string().optional(),
        use: z.enum(['home', 'work', 'temp', 'old', 'mobile']).optional(),
        extension: z.array(ExtensionSchema).optional(),
    })).optional(),
    address: z.array(z.object({
        use: z.enum(['home', 'work', 'temp', 'old', 'billing']).optional(),
        type: z.enum(['postal', 'physical', 'both']).optional(),
        text: z.string().optional(),
        line: z.array(z.string()).optional(),
        city: z.string().optional(),
        state: z.string().optional(),
        postalCode: z.string().optional(),
        country: z.string().optional(),
        extension: z.array(ExtensionSchema).optional(),
    })).optional(),
    partOf: ReferenceSchema.optional(),
    contact: z.array(z.object({
        purpose: CodeableConceptSchema.optional(),
        name: z.object({ text: z.string().optional(), family: z.string().optional(), given: z.array(z.string()).optional() }).optional(),
        telecom: z.array(z.object({ system: z.string().optional(), value: z.string().optional() })).optional(),
        extension: z.array(ExtensionSchema).optional(),
        modifierExtension: z.array(ExtensionSchema).optional(),
    })).optional(),
    endpoint: z.array(ReferenceSchema).optional(),
    extension: z.array(ExtensionSchema).optional(),
    modifierExtension: z.array(ExtensionSchema).optional(),
});

export type Organization = z.infer<typeof OrganizationSchema>;
