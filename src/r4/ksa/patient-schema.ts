import { z } from 'zod';
import { PatientBaseSchema } from '../patient-schema';
import { SaudiIdentifierSchema, SaudiSystems } from './common';
import { CodeableConceptSchema } from '../common';

/**
 * Saudi Nationality Extension (NPHIES/KSA-Core common).
 */
export const SaudiNationalityExtensionSchema = z.object({
    url: z.literal('http://hl7.org/fhir/StructureDefinition/patient-nationality'),
    extension: z.array(z.object({
        url: z.literal('code'),
        valueCodeableConcept: CodeableConceptSchema,
    })).optional(),
});

/**
 * Saudi Religion Extension.
 */
export const SaudiReligionExtensionSchema = z.object({
    url: z.literal('http://hl7.org/fhir/StructureDefinition/patient-religion'),
    valueCodeableConcept: CodeableConceptSchema,
});

/**
 * Zod schema for validating Saudi-compliant Patient resources.
 * Aligned with NPHIES requirements for National ID / Iqama.
 */
export const SaudiPatientSchema = PatientBaseSchema.extend({
    // Store identifiers as an array of any for base validation, then refine strictly
    identifier: z.array(z.any()).min(1, "Saudi Patient must have at least one identifier"),
}).superRefine((data: any, ctx: z.RefinementCtx) => {
    // 1. Verify mandatory Saudi Identity (National ID or Iqama) and validate each identifier
    let hasSaudiId = false;

    if (data.identifier) {
        data.identifier.forEach((id: any, index: number) => {
            // Check if this is a Saudi ID and validate it strictly if so
            if (id.system === SaudiSystems.NationalID || id.system === SaudiSystems.Iqama) {
                const result = SaudiIdentifierSchema.safeParse(id);
                if (!result.success) {
                    // Use 'as any' to bypass the Zod 4 inference quirk where .issues collapses to {}
                    const firstIssue = (result.error.issues as any)?.[0];
                    ctx.addIssue({
                        code: "custom",
                        message: `Invalid Saudi ID: ${firstIssue?.message || 'Unknown error'}`,
                        path: ["identifier", index]
                    });
                } else {
                    hasSaudiId = true;
                }
            }
        });
    }

    if (!hasSaudiId) {
        ctx.addIssue({
            code: "custom",
            message: "Saudi Patient must have at least one valid Saudi National ID or Iqama ID identifier.",
            path: ["identifier"]
        });
    }

    // 2. Validate Saudi Extensions if present
    if (data.extension) {
        data.extension.forEach((ext: any, index: number) => {
            // Validate Nationality Extension format
            if (ext.url === 'http://hl7.org/fhir/StructureDefinition/patient-nationality') {
                const result = SaudiNationalityExtensionSchema.safeParse(ext);
                if (!result.success) {
                    const firstIssue = (result.error.issues as any)?.[0];
                    ctx.addIssue({
                        code: "custom",
                        message: `Invalid Saudi Nationality extension: ${firstIssue?.message || 'Unknown error'}`,
                        path: ["extension", index]
                    });
                }
            }
            // Validate Religion Extension format
            if (ext.url === 'http://hl7.org/fhir/StructureDefinition/patient-religion') {
                const result = SaudiReligionExtensionSchema.safeParse(ext);
                if (!result.success) {
                    const firstIssue = (result.error.issues as any)?.[0];
                    ctx.addIssue({
                        code: "custom",
                        message: `Invalid Saudi Religion extension: ${firstIssue?.message || 'Unknown error'}`,
                        path: ["extension", index]
                    });
                }
            }
        });
    }
});

export type SaudiPatient = z.infer<typeof SaudiPatientSchema>;
