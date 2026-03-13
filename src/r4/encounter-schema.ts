import { z } from 'zod';
import { CodeableConceptSchema, CodingSchema, ReferenceSchema, ExtensionSchema, MetaSchema, NarrativeSchema, FhirDateTimeSchema, IdentifierSchema } from './common';

/**
 * FHIR R4 Encounter schema.
 * Spec: https://hl7.org/fhir/R4/encounter.html
 * Required: status (1..1), class (1..1)
 */

export const EncounterSchema = z.object({
    resourceType: z.literal('Encounter'),
    id: z.string().optional(),
    meta: MetaSchema.optional(),
    text: NarrativeSchema.optional(),
    identifier: z.array(IdentifierSchema).optional(),
    status: z.enum(['planned', 'arrived', 'triaged', 'in-progress', 'onleave', 'finished', 'cancelled', 'entered-in-error', 'unknown']),
    statusHistory: z.array(z.object({
        status: z.enum(['planned', 'arrived', 'triaged', 'in-progress', 'onleave', 'finished', 'cancelled', 'entered-in-error', 'unknown']),
        period: z.object({ start: FhirDateTimeSchema.optional(), end: FhirDateTimeSchema.optional() }),
        extension: z.array(ExtensionSchema).optional(),
        modifierExtension: z.array(ExtensionSchema).optional(),
    })).optional(),
    class: CodingSchema,
    classHistory: z.array(z.object({
        class: CodingSchema,
        period: z.object({ start: FhirDateTimeSchema.optional(), end: FhirDateTimeSchema.optional() }),
    })).optional(),
    type: z.array(CodeableConceptSchema).optional(),
    serviceType: CodeableConceptSchema.optional(),
    priority: CodeableConceptSchema.optional(),
    subject: ReferenceSchema.optional(),
    episodeOfCare: z.array(ReferenceSchema).optional(),
    basedOn: z.array(ReferenceSchema).optional(),
    participant: z.array(z.object({
        type: z.array(CodeableConceptSchema).optional(),
        period: z.object({ start: FhirDateTimeSchema.optional(), end: FhirDateTimeSchema.optional() }).optional(),
        individual: ReferenceSchema.optional(),
        extension: z.array(ExtensionSchema).optional(),
        modifierExtension: z.array(ExtensionSchema).optional(),
    })).optional(),
    appointment: z.array(ReferenceSchema).optional(),
    period: z.object({
        start: FhirDateTimeSchema.optional(),
        end: FhirDateTimeSchema.optional(),
    }).optional(),
    length: z.object({
        value: z.number().optional(),
        unit: z.string().optional(),
        system: z.string().optional(),
        code: z.string().optional(),
    }).optional(),
    reasonCode: z.array(CodeableConceptSchema).optional(),
    reasonReference: z.array(ReferenceSchema).optional(),
    diagnosis: z.array(z.object({
        condition: ReferenceSchema,
        use: CodeableConceptSchema.optional(),
        rank: z.number().int().positive().optional(),
        extension: z.array(ExtensionSchema).optional(),
        modifierExtension: z.array(ExtensionSchema).optional(),
    })).optional(),
    account: z.array(ReferenceSchema).optional(),
    hospitalization: z.object({
        preAdmissionIdentifier: IdentifierSchema.optional(),
        origin: ReferenceSchema.optional(),
        admitSource: CodeableConceptSchema.optional(),
        reAdmission: CodeableConceptSchema.optional(),
        dietPreference: z.array(CodeableConceptSchema).optional(),
        specialCourtesy: z.array(CodeableConceptSchema).optional(),
        specialArrangement: z.array(CodeableConceptSchema).optional(),
        destination: ReferenceSchema.optional(),
        dischargeDisposition: CodeableConceptSchema.optional(),
        extension: z.array(ExtensionSchema).optional(),
        modifierExtension: z.array(ExtensionSchema).optional(),
    }).optional(),
    location: z.array(z.object({
        location: ReferenceSchema,
        status: z.enum(['planned', 'active', 'reserved', 'completed']).optional(),
        physicalType: CodeableConceptSchema.optional(),
        period: z.object({ start: FhirDateTimeSchema.optional(), end: FhirDateTimeSchema.optional() }).optional(),
        extension: z.array(ExtensionSchema).optional(),
        modifierExtension: z.array(ExtensionSchema).optional(),
    })).optional(),
    serviceProvider: ReferenceSchema.optional(),
    partOf: ReferenceSchema.optional(),
    extension: z.array(ExtensionSchema).optional(),
    modifierExtension: z.array(ExtensionSchema).optional(),
});

export type Encounter = z.infer<typeof EncounterSchema>;
