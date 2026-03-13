import { z } from 'zod';
import { CodingSchema, ReferenceSchema, ExtensionSchema, MetaSchema, NarrativeSchema, FhirDateTimeSchema, IdentifierSchema } from './common';

/**
 * FHIR R4 ImagingStudy schema.
 * Spec: https://hl7.org/fhir/R4/imagingstudy.html
 * Required: status (1..1), subject (1..1)
 */

export const ImagingStudySchema = z.object({
    resourceType: z.literal('ImagingStudy'),
    id: z.string().optional(),
    meta: MetaSchema.optional(),
    text: NarrativeSchema.optional(),
    identifier: z.array(IdentifierSchema).optional(),
    status: z.enum(['registered', 'available', 'cancelled', 'entered-in-error', 'unknown']),
    modality: z.array(CodingSchema).optional(),
    subject: ReferenceSchema,
    encounter: ReferenceSchema.optional(),
    started: FhirDateTimeSchema.optional(),
    basedOn: z.array(ReferenceSchema).optional(),
    referrer: ReferenceSchema.optional(),
    interpreter: z.array(ReferenceSchema).optional(),
    endpoint: z.array(ReferenceSchema).optional(),
    numberOfSeries: z.number().int().nonnegative().optional(),
    numberOfInstances: z.number().int().nonnegative().optional(),
    procedureReference: ReferenceSchema.optional(),
    procedureCode: z.array(z.any()).optional(),
    location: ReferenceSchema.optional(),
    reasonCode: z.array(z.any()).optional(),
    reasonReference: z.array(ReferenceSchema).optional(),
    note: z.array(z.object({ text: z.string() })).optional(),
    description: z.string().optional(),
    series: z.array(z.object({
        uid: z.string(),
        number: z.number().int().nonnegative().optional(),
        modality: CodingSchema,
        description: z.string().optional(),
        numberOfInstances: z.number().int().nonnegative().optional(),
        endpoint: z.array(ReferenceSchema).optional(),
        bodySite: CodingSchema.optional(),
        laterality: CodingSchema.optional(),
        specimen: z.array(ReferenceSchema).optional(),
        started: FhirDateTimeSchema.optional(),
        performer: z.array(z.object({
            role: z.any().optional(),
            actor: ReferenceSchema,
        })).optional(),
        instance: z.array(z.object({
            uid: z.string(),
            sopClass: CodingSchema,
            number: z.number().int().nonnegative().optional(),
            title: z.string().optional(),
        })).optional(),
        extension: z.array(ExtensionSchema).optional(),
        modifierExtension: z.array(ExtensionSchema).optional(),
    })).optional(),
    extension: z.array(ExtensionSchema).optional(),
    modifierExtension: z.array(ExtensionSchema).optional(),
});

export type ImagingStudy = z.infer<typeof ImagingStudySchema>;
