import { z } from 'zod';
import { CodeableConceptSchema, ReferenceSchema, ExtensionSchema, MetaSchema, NarrativeSchema, IdentifierSchema, FhirDateTimeSchema } from './common';

/**
 * FHIR R4 PractitionerRole schema.
 * Spec: https://hl7.org/fhir/R4/practitionerrole.html
 */

export const PractitionerRoleSchema = z.object({
    resourceType: z.literal('PractitionerRole'),
    id: z.string().optional(),
    meta: MetaSchema.optional(),
    text: NarrativeSchema.optional(),
    identifier: z.array(IdentifierSchema).optional(),
    active: z.boolean().optional(),
    period: z.object({
        start: FhirDateTimeSchema.optional(),
        end: FhirDateTimeSchema.optional(),
    }).optional(),
    practitioner: ReferenceSchema.optional(),
    organization: ReferenceSchema.optional(),
    code: z.array(CodeableConceptSchema).optional(),
    specialty: z.array(CodeableConceptSchema).optional(),
    location: z.array(ReferenceSchema).optional(),
    healthcareService: z.array(ReferenceSchema).optional(),
    telecom: z.array(z.object({
        system: z.enum(['phone', 'fax', 'email', 'pager', 'url', 'sms', 'other']).optional(),
        value: z.string().optional(),
        use: z.enum(['home', 'work', 'temp', 'old', 'mobile']).optional(),
        extension: z.array(ExtensionSchema).optional(),
    })).optional(),
    availableTime: z.array(z.object({
        daysOfWeek: z.array(z.enum(['mon', 'tue', 'wed', 'thu', 'fri', 'sat', 'sun'])).optional(),
        allDay: z.boolean().optional(),
        availableStartTime: z.string().optional(),
        availableEndTime: z.string().optional(),
    })).optional(),
    notAvailable: z.array(z.object({
        description: z.string(),
        during: z.object({
            start: FhirDateTimeSchema.optional(),
            end: FhirDateTimeSchema.optional(),
        }).optional(),
    })).optional(),
    availabilityExceptions: z.string().optional(),
    endpoint: z.array(ReferenceSchema).optional(),
    extension: z.array(ExtensionSchema).optional(),
    modifierExtension: z.array(ExtensionSchema).optional(),
});

export type PractitionerRole = z.infer<typeof PractitionerRoleSchema>;
