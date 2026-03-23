import { z } from 'zod';
import { CodeableConceptSchema, ReferenceSchema, ExtensionSchema, MetaSchema, NarrativeSchema, FhirDateSchema, FhirDateTimeSchema, IdentifierSchema, AttachmentSchema, PeriodSchema } from './common';

/**
 * FHIR R4 Patient schema.
 * Spec: https://hl7.org/fhir/R4/patient.html
 */

const HumanNameSchema = z.object({
    use: z.enum(['usual', 'official', 'temp', 'nickname', 'anonymous', 'old', 'maiden']).optional(),
    text: z.string().optional(),
    family: z.string().optional(),
    given: z.array(z.string()).optional(),
    prefix: z.array(z.string()).optional(),
    suffix: z.array(z.string()).optional(),
    period: PeriodSchema.optional(),
    extension: z.array(ExtensionSchema).optional(),
});

const ContactPointSchema = z.object({
    system: z.enum(['phone', 'fax', 'email', 'pager', 'url', 'sms', 'other']).optional(),
    value: z.string().optional(),
    use: z.enum(['home', 'work', 'temp', 'old', 'mobile']).optional(),
    rank: z.number().int().positive().optional(),
    period: PeriodSchema.optional(),
    extension: z.array(ExtensionSchema).optional(),
});

const AddressSchema = z.object({
    use: z.enum(['home', 'work', 'temp', 'old', 'billing']).optional(),
    type: z.enum(['postal', 'physical', 'both']).optional(),
    text: z.string().optional(),
    line: z.array(z.string()).optional(),
    city: z.string().optional(),
    district: z.string().optional(),
    state: z.string().optional(),
    postalCode: z.string().optional(),
    country: z.string().optional(),
    period: PeriodSchema.optional(),
    extension: z.array(ExtensionSchema).optional(),
});

export const PatientBaseSchema = z.object({
    resourceType: z.literal('Patient'),
    id: z.string().optional(),
    meta: MetaSchema.optional(),
    text: NarrativeSchema.optional(),
    identifier: z.array(IdentifierSchema).optional(),
    active: z.boolean().optional(),
    name: z.array(HumanNameSchema).optional(),
    telecom: z.array(ContactPointSchema).optional(),
    gender: z.enum(['male', 'female', 'other', 'unknown']).optional(),
    birthDate: FhirDateSchema.optional(),
    deceasedBoolean: z.boolean().optional(),
    deceasedDateTime: FhirDateTimeSchema.optional(),
    address: z.array(AddressSchema).optional(),
    maritalStatus: CodeableConceptSchema.optional(),
    multipleBirthBoolean: z.boolean().optional(),
    multipleBirthInteger: z.number().int().optional(),
    photo: z.array(AttachmentSchema).optional(),
    contact: z.array(z.object({
        relationship: z.array(CodeableConceptSchema).optional(),
        role: z.array(CodeableConceptSchema).optional(),
        name: HumanNameSchema.optional(),
        additionalName: z.array(HumanNameSchema).optional(),
        telecom: z.array(ContactPointSchema).optional(),
        address: AddressSchema.optional(),
        additionalAddress: z.array(AddressSchema).optional(),
        gender: z.enum(['male', 'female', 'other', 'unknown']).optional(),
        organization: ReferenceSchema.optional(),
        period: PeriodSchema.optional(),
        extension: z.array(ExtensionSchema).optional(),
        modifierExtension: z.array(ExtensionSchema).optional(),
    })).optional(),
    communication: z.array(z.object({
        language: CodeableConceptSchema,
        preferred: z.boolean().optional(),
    })).optional(),
    generalPractitioner: z.array(ReferenceSchema).optional(),
    managingOrganization: ReferenceSchema.optional(),
    link: z.array(z.object({
        other: ReferenceSchema,
        type: z.enum(['replaced-by', 'replaces', 'refer', 'seealso']),
    })).optional(),
    extension: z.array(ExtensionSchema).optional(),
    modifierExtension: z.array(ExtensionSchema).optional(),
});

/**
 * Zod schema for validating FHIR R4 Patient resources with choice element hardening.
 */
export const PatientSchema = PatientBaseSchema.superRefine((data, ctx) => {
    // 1. deceased[x] choice element (0..1)
    if (data.deceasedBoolean !== undefined && data.deceasedDateTime !== undefined) {
        ctx.addIssue({
            code: z.ZodIssueCode.custom,
            message: "Patient must contain at most one of deceasedBoolean OR deceasedDateTime.",
            path: ["deceasedBoolean", "deceasedDateTime"]
        });
    }

    // 2. multipleBirth[x] choice element (0..1)
    if (data.multipleBirthBoolean !== undefined && data.multipleBirthInteger !== undefined) {
        ctx.addIssue({
            code: z.ZodIssueCode.custom,
            message: "Patient must contain at most one of multipleBirthBoolean OR multipleBirthInteger.",
            path: ["multipleBirthBoolean", "multipleBirthInteger"]
        });
    }
});

export type Patient = z.infer<typeof PatientSchema>;
