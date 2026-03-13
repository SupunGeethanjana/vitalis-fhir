import { z } from 'zod';
import { IdentifierSchema } from '../common';

/**
 * Saudi-specific Regex patterns.
 */
export const SaudiNationalIdRegex = /^[1][0-9]{9}$/;
export const SaudiIqamaIdRegex = /^[2][0-9]{9}$/;
export const SaudiBorderNumberRegex = /^[34][0-9]{9}$/;

/**
 * NPHIES / Saudi Official Identifier Systems.
 */
export const SaudiSystems = {
    NationalID: 'http://nphies.sa/identifier/nationalid',
    Iqama: 'http://nphies.sa/identifier/iqama',
    BorderNumber: 'http://nphies.sa/identifier/border-number',
    Passport: 'http://nphies.sa/identifier/passport',
    MOHLicense: 'http://nphies.sa/identifier/moh-license',
    SCHSLicense: 'http://nphies.sa/identifier/schs-license',
} as const;

/**
 * Zod schema for a Saudi National ID identifier.
 */
export const SaudiNationalIdSchema = IdentifierSchema.extend({
    system: z.literal(SaudiSystems.NationalID),
    value: z.string().regex(SaudiNationalIdRegex, "Invalid Saudi National ID format (must be 10 digits starting with 1)"),
});

/**
 * Zod schema for a Saudi Iqama ID identifier.
 */
export const SaudiIqamaIdSchema = IdentifierSchema.extend({
    system: z.literal(SaudiSystems.Iqama),
    value: z.string().regex(SaudiIqamaIdRegex, "Invalid Saudi Iqama ID format (must be 10 digits starting with 2)"),
});

/**
 * Zod schema for a Saudi identifier (National ID or Iqama).
 */
export const SaudiIdentifierSchema = z.union([SaudiNationalIdSchema, SaudiIqamaIdSchema]);
