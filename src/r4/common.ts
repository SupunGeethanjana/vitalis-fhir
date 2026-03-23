import { z } from 'zod';

/**
 * Shared FHIR R4 primitive schemas reused across all resource schemas.
 */

/**
 * Zod schema for FHIR R4 Coding datatype.
 */
export const CodingSchema = z.object({
    system: z.string().optional(),
    version: z.string().optional(),
    code: z.string().optional(),
    display: z.string().optional(),
    userSelected: z.boolean().optional(),
});

/**
 * Zod schema for FHIR R4 Period datatype.
 */
export const PeriodSchema = z.object({
    start: z.string().optional(),
    end: z.string().optional(),
});

/**
 * Zod schema for FHIR R4 CodeableConcept datatype.
 */
export const CodeableConceptSchema = z.object({
    coding: z.array(CodingSchema).optional(),
    text: z.string().optional(),
});

/**
 * Zod schema for FHIR R4 Reference datatype.
 */
export const ReferenceSchema = z.object({
    reference: z.string().optional(),
    type: z.string().optional(),
    display: z.string().optional(),
});

/**
 * Zod schema for FHIR R4 Identifier datatype.
 * Spec: https://hl7.org/fhir/R4/datatypes.html#Identifier
 */
export const IdentifierSchema = z.object({
    use: z.enum(['usual', 'official', 'temp', 'secondary', 'old']).optional(),
    type: CodeableConceptSchema.optional(),
    system: z.string().optional(),
    value: z.string().optional(),
    period: PeriodSchema.optional(),
    assigner: ReferenceSchema.optional(),
});


/**
 * Zod schema for FHIR R4 Extension datatype.
 */
export const ExtensionSchema: z.ZodType<any> = z.lazy(() => z.object({
    url: z.string(),
    valueString: z.string().optional(),
    valueInteger: z.number().optional(),
    valueBoolean: z.boolean().optional(),
    valueCodeableConcept: CodeableConceptSchema.optional(),
    valueReference: ReferenceSchema.optional(),
    extension: z.array(ExtensionSchema).optional()
}));

/**
 * Zod schema for FHIR R4 Attachment datatype.
 * Spec: https://hl7.org/fhir/R4/datatypes.html#Attachment
 */
export const AttachmentSchema = z.object({
    contentType: z.string().optional(),
    language: z.string().optional(),
    data: z.string().optional(),
    url: z.string().optional(),
    size: z.number().optional(),
    hash: z.string().optional(),
    title: z.string().optional(),
    creation: z.string().optional(),
});

/**
 * Zod schema for FHIR R4 Meta datatype.
 */
export const MetaSchema = z.object({
    versionId: z.string().optional(),
    lastUpdated: z.string().optional(),
    source: z.string().optional(),
    profile: z.array(z.string()).optional(),
    security: z.array(CodingSchema).optional(),
    tag: z.array(CodingSchema).optional(),
});

/**
 * Zod schema for FHIR R4 Narrative datatype.
 */
export const NarrativeSchema = z.object({
    status: z.enum(['generated', 'extensions', 'additional', 'empty']),
    div: z.string(),
});

/**
 * Zod schema for FHIR R4 date (YYYY, YYYY-MM, or YYYY-MM-DD).
 */
export const FhirDateSchema = z.string().regex(/^([0-9]([0-9]([0-9][1-9]|[1-9]0)|[1-9]00)|[1-9]000)(-(0[1-9]|1[0-2])(-(0[1-9]|[1-2][0-9]|3[0-1]))?)?$/, "Invalid FHIR R4 date format (expected YYYY, YYYY-MM, or YYYY-MM-DD)");

/**
 * Zod schema for FHIR R4 dateTime.
 */
export const FhirDateTimeSchema = z.string().regex(/^([0-9]([0-9]([0-9][1-9]|[1-9]0)|[1-9]00)|[1-9]000)(-(0[1-9]|1[0-2])(-(0[1-9]|[1-2][0-9]|3[0-1])(T([01][0-9]|2[0-3]):[0-5][0-9]:([0-5][0-9]|60)(\.[0-9]+)?(Z|(\+|-)((0[0-9]|1[0-3]):[0-5][0-9]|14:00)))?)?)?$/, "Invalid FHIR R4 dateTime format (e.g. 2023-10-27T10:30:00Z)");

/**
 * Zod schema for FHIR R4 instant.
 */
export const FhirInstantSchema = z.string().regex(/^([0-9]([0-9]([0-9][1-9]|[1-9]0)|[1-9]00)|[1-9]000)-(0[1-9]|1[0-2])-(0[1-9]|[1-2][0-9]|3[0-1])T([01][0-9]|2[0-3]):[0-5][0-9]:([0-5][0-9]|60)(\.[0-9]+)?(Z|(\+|-)((0[0-9]|1[0-3]):[0-5][0-9]|14:00))$/, "Invalid FHIR R4 instant format (expected full precision with timezone)");
