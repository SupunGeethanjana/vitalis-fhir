import { z } from 'zod';
import { CodeableConceptSchema, ReferenceSchema, ExtensionSchema, MetaSchema, NarrativeSchema, FhirDateTimeSchema, IdentifierSchema } from './common';

/**
 * FHIR R4 DocumentReference schema.
 * Spec: https://hl7.org/fhir/R4/documentreference.html
 * Required: status (1..1), content[1..*] (1..*)
 */

export const DocumentReferenceSchema = z.object({
    resourceType: z.literal('DocumentReference'),
    id: z.string().optional(),
    meta: MetaSchema.optional(),
    text: NarrativeSchema.optional(),
    masterIdentifier: IdentifierSchema.optional(),
    identifier: z.array(IdentifierSchema).optional(),
    status: z.enum(['current', 'superseded', 'entered-in-error']),
    docStatus: z.enum(['preliminary', 'final', 'amended', 'entered-in-error']).optional(),
    type: CodeableConceptSchema.optional(),
    category: z.array(CodeableConceptSchema).optional(),
    subject: ReferenceSchema.optional(),
    date: FhirDateTimeSchema.optional(),
    author: z.array(ReferenceSchema).optional(),
    authenticator: ReferenceSchema.optional(),
    custodian: ReferenceSchema.optional(),
    relatesTo: z.array(z.object({
        code: z.enum(['replaces', 'transforms', 'signs', 'appends']),
        target: ReferenceSchema,
        extension: z.array(ExtensionSchema).optional(),
        modifierExtension: z.array(ExtensionSchema).optional(),
    })).optional(),
    description: z.string().optional(),
    securityLabel: z.array(CodeableConceptSchema).optional(),
    content: z.array(z.object({
        attachment: z.object({
            contentType: z.string().optional(),
            language: z.string().optional(),
            data: z.string().optional(),
            url: z.string().optional(),
            size: z.number().optional(),
            hash: z.string().optional(),
            title: z.string().optional(),
            creation: FhirDateTimeSchema.optional(),
        }),
        format: z.object({
            system: z.string().optional(),
            code: z.string().optional(),
            display: z.string().optional(),
        }).optional(),
        extension: z.array(ExtensionSchema).optional(),
        modifierExtension: z.array(ExtensionSchema).optional(),
    })).min(1),
    context: z.object({
        encounter: z.array(ReferenceSchema).optional(),
        event: z.array(CodeableConceptSchema).optional(),
        period: z.object({ start: FhirDateTimeSchema.optional(), end: FhirDateTimeSchema.optional() }).optional(),
        facilityType: CodeableConceptSchema.optional(),
        practiceSetting: CodeableConceptSchema.optional(),
        sourcePatientInfo: ReferenceSchema.optional(),
        related: z.array(ReferenceSchema).optional(),
        extension: z.array(ExtensionSchema).optional(),
        modifierExtension: z.array(ExtensionSchema).optional(),
    }).optional(),
    extension: z.array(ExtensionSchema).optional(),
    modifierExtension: z.array(ExtensionSchema).optional(),
});

export type DocumentReference = z.infer<typeof DocumentReferenceSchema>;
