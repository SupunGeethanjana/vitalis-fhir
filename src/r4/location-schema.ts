import { z } from 'zod';
import { CodeableConceptSchema, CodingSchema, ReferenceSchema, ExtensionSchema, MetaSchema, NarrativeSchema, IdentifierSchema } from './common';

/**
 * FHIR R4 Location schema.
 * Spec: https://hl7.org/fhir/R4/location.html
 */

export const LocationSchema = z.object({
    resourceType: z.literal('Location'),
    id: z.string().optional(),
    meta: MetaSchema.optional(),
    text: NarrativeSchema.optional(),
    identifier: z.array(IdentifierSchema).optional(),
    status: z.enum(['active', 'suspended', 'inactive']).optional(),
    operationalStatus: CodingSchema.optional(),
    name: z.string().optional(),
    alias: z.array(z.string()).optional(),
    description: z.string().optional(),
    mode: z.enum(['instance', 'kind']).optional(),
    type: z.array(CodeableConceptSchema).optional(),
    telecom: z.array(z.object({
        system: z.enum(['phone', 'fax', 'email', 'pager', 'url', 'sms', 'other']).optional(),
        value: z.string().optional(),
        use: z.enum(['home', 'work', 'temp', 'old', 'mobile']).optional(),
    })).optional(),
    address: z.object({
        use: z.enum(['home', 'work', 'temp', 'old', 'billing']).optional(),
        type: z.enum(['postal', 'physical', 'both']).optional(),
        text: z.string().optional(),
        line: z.array(z.string()).optional(),
        city: z.string().optional(),
        state: z.string().optional(),
        postalCode: z.string().optional(),
        country: z.string().optional(),
    }).optional(),
    physicalType: CodeableConceptSchema.optional(),
    position: z.object({
        longitude: z.number(),
        latitude: z.number(),
        altitude: z.number().optional(),
    }).optional(),
    managingOrganization: ReferenceSchema.optional(),
    partOf: ReferenceSchema.optional(),
    hoursOfOperation: z.array(z.object({
        daysOfWeek: z.array(z.enum(['mon', 'tue', 'wed', 'thu', 'fri', 'sat', 'sun'])).optional(),
        allDay: z.boolean().optional(),
        openingTime: z.string().optional(),
        closingTime: z.string().optional(),
    })).optional(),
    availabilityExceptions: z.string().optional(),
    endpoint: z.array(ReferenceSchema).optional(),
    extension: z.array(ExtensionSchema).optional(),
    modifierExtension: z.array(ExtensionSchema).optional(),
});

export type Location = z.infer<typeof LocationSchema>;
