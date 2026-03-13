import { z } from 'zod';
import { CodeableConceptSchema, ReferenceSchema, ExtensionSchema, MetaSchema, NarrativeSchema, FhirDateTimeSchema, IdentifierSchema } from './common';

/**
 * FHIR R4 Specimen schema.
 * Spec: https://hl7.org/fhir/R4/specimen.html
 */

export const SpecimenSchema = z.object({
    resourceType: z.literal('Specimen'),
    id: z.string().optional(),
    meta: MetaSchema.optional(),
    text: NarrativeSchema.optional(),
    identifier: z.array(IdentifierSchema).optional(),
    accessionIdentifier: IdentifierSchema.optional(),
    status: z.enum(['available', 'unavailable', 'unsatisfactory', 'entered-in-error']).optional(),
    type: CodeableConceptSchema.optional(),
    subject: ReferenceSchema.optional(),
    receivedTime: FhirDateTimeSchema.optional(),
    parent: z.array(ReferenceSchema).optional(),
    request: z.array(ReferenceSchema).optional(),
    collection: z.object({
        collector: ReferenceSchema.optional(),
        collectedDateTime: FhirDateTimeSchema.optional(),
        collectedPeriod: z.object({
            start: FhirDateTimeSchema.optional(),
            end: FhirDateTimeSchema.optional(),
        }).optional(),
        duration: z.any().optional(),
        quantity: z.any().optional(),
        method: CodeableConceptSchema.optional(),
        bodySite: CodeableConceptSchema.optional(),
        fastingStatusCodecept: CodeableConceptSchema.optional(),
        fastingStatusDuration: z.any().optional(),
        extension: z.array(ExtensionSchema).optional(),
        modifierExtension: z.array(ExtensionSchema).optional(),
    }).optional(),
    processing: z.array(z.object({
        description: z.string().optional(),
        procedure: CodeableConceptSchema.optional(),
        additive: z.array(ReferenceSchema).optional(),
        timeDateTime: FhirDateTimeSchema.optional(),
        timePeriod: z.any().optional(),
        extension: z.array(ExtensionSchema).optional(),
        modifierExtension: z.array(ExtensionSchema).optional(),
    })).optional(),
    container: z.array(z.object({
        identifier: z.array(IdentifierSchema).optional(),
        description: z.string().optional(),
        type: CodeableConceptSchema.optional(),
        capacity: z.any().optional(),
        specimenQuantity: z.any().optional(),
        additiveCodeableConcept: CodeableConceptSchema.optional(),
        additiveReference: ReferenceSchema.optional(),
        extension: z.array(ExtensionSchema).optional(),
        modifierExtension: z.array(ExtensionSchema).optional(),
    })).optional(),
    condition: z.array(CodeableConceptSchema).optional(),
    note: z.array(z.object({ text: z.string() })).optional(),
    extension: z.array(ExtensionSchema).optional(),
    modifierExtension: z.array(ExtensionSchema).optional(),
});

export type Specimen = z.infer<typeof SpecimenSchema>;
