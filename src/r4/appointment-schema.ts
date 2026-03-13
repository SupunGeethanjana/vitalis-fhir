import { z } from 'zod';
import { CodeableConceptSchema, ReferenceSchema, ExtensionSchema, MetaSchema, NarrativeSchema, FhirDateTimeSchema, IdentifierSchema } from './common';

/**
 * FHIR R4 Appointment schema.
 * Spec: https://hl7.org/fhir/R4/appointment.html
 * Required: status (1..1), participant[1..*] (1..*)
 */

export const AppointmentSchema = z.object({
    resourceType: z.literal('Appointment'),
    id: z.string().optional(),
    meta: MetaSchema.optional(),
    text: NarrativeSchema.optional(),
    identifier: z.array(IdentifierSchema).optional(),
    status: z.enum(['proposed', 'pending', 'booked', 'arrived', 'fulfilled', 'cancelled', 'noshow', 'entered-in-error', 'checked-in', 'waitlist']),
    cancelationReason: CodeableConceptSchema.optional(),
    serviceCategory: z.array(CodeableConceptSchema).optional(),
    serviceType: z.array(CodeableConceptSchema).optional(),
    specialty: z.array(CodeableConceptSchema).optional(),
    appointmentType: CodeableConceptSchema.optional(),
    reasonCode: z.array(CodeableConceptSchema).optional(),
    reasonReference: z.array(ReferenceSchema).optional(),
    priority: z.number().int().nonnegative().optional(),
    description: z.string().optional(),
    supportingInformation: z.array(ReferenceSchema).optional(),
    start: FhirDateTimeSchema.optional(),
    end: FhirDateTimeSchema.optional(),
    minutesDuration: z.number().int().positive().optional(),
    slot: z.array(ReferenceSchema).optional(),
    created: FhirDateTimeSchema.optional(),
    comment: z.string().optional(),
    patientInstruction: z.string().optional(),
    basedOn: z.array(ReferenceSchema).optional(),
    participant: z.array(z.object({
        type: z.array(CodeableConceptSchema).optional(),
        actor: ReferenceSchema.optional(),
        required: z.enum(['required', 'optional', 'information-only']).optional(),
        status: z.enum(['accepted', 'declined', 'tentative', 'needs-action']),
        period: z.any().optional(),
        extension: z.array(ExtensionSchema).optional(),
        modifierExtension: z.array(ExtensionSchema).optional(),
    })).min(1),
    requestedPeriod: z.array(z.any()).optional(),
    extension: z.array(ExtensionSchema).optional(),
    modifierExtension: z.array(ExtensionSchema).optional(),
});

export type Appointment = z.infer<typeof AppointmentSchema>;
