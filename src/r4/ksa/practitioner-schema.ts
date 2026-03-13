import { z } from 'zod';
import { PractitionerSchema } from '../practitioner-schema';
import { SaudiSystems } from './common';

/**
 * Zod schema for validating Saudi-compliant Practitioner resources.
 * Includes validation for MOH and SCHS professional licenses.
 */
export const SaudiPractitionerSchema = PractitionerSchema.extend({
    // Practitioners in Saudi must typically have a professional license from MOH or SCHS.
    identifier: z.array(z.any()).min(1, "Saudi Practitioner must have at least one identifier (MOH or SCHS license recommended)"),
}).superRefine((data, ctx) => {
    const hasSaudiLicense = data.identifier?.some((id: any) => 
        id.system === SaudiSystems.MOHLicense || id.system === SaudiSystems.SCHSLicense
    );

    if (!hasSaudiLicense) {
        ctx.addIssue({
            code: z.ZodIssueCode.custom,
            message: "Saudi Practitioner should have at least one valid MOH License or Saudi Commission for Health Specialties (SCHS) license.",
            path: ["identifier"]
        });
    }
});

export type SaudiPractitioner = z.infer<typeof SaudiPractitionerSchema>;
