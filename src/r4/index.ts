/**
 * Shared Types
 */
export * from './common';

/**
 * FHIR R4 Resources
 */

export { AllergyIntoleranceSchema } from './allergy-intolerance-schema';
export type { AllergyIntolerance } from './allergy-intolerance-schema';

export { ObservationSchema } from './observation-schema';
export type { Observation } from './observation-schema';

export { ConditionSchema } from './condition-schema';
export type { Condition } from './condition-schema';

export { MedicationRequestSchema } from './medication-request-schema';
export type { MedicationRequest } from './medication-request-schema';

export { PatientSchema } from './patient-schema';
export type { Patient } from './patient-schema';

export { PractitionerSchema } from './practitioner-schema';
export type { Practitioner } from './practitioner-schema';

export { OrganizationSchema } from './organization-schema';
export type { Organization } from './organization-schema';

export { PractitionerRoleSchema } from './practitioner-role-schema';
export type { PractitionerRole } from './practitioner-role-schema';

export { RelatedPersonSchema } from './related-person-schema';
export type { RelatedPerson } from './related-person-schema';

export { EncounterSchema } from './encounter-schema';
export type { Encounter } from './encounter-schema';

export { CompositionSchema } from './composition-schema';
export type { Composition } from './composition-schema';

export { DocumentReferenceSchema } from './document-reference-schema';
export type { DocumentReference } from './document-reference-schema';

export { ClinicalImpressionSchema } from './clinical-impression-schema';
export type { ClinicalImpression } from './clinical-impression-schema';

export { ProcedureSchema } from './procedure-schema';
export type { Procedure } from './procedure-schema';

export { FamilyMemberHistorySchema } from './family-member-history-schema';
export type { FamilyMemberHistory } from './family-member-history-schema';

export { RiskAssessmentSchema } from './risk-assessment-schema';
export type { RiskAssessment } from './risk-assessment-schema';

export { DiagnosticReportSchema } from './diagnostic-report-schema';
export type { DiagnosticReport } from './diagnostic-report-schema';

export { SpecimenSchema } from './specimen-schema';
export type { Specimen } from './specimen-schema';

export { ImagingStudySchema } from './imaging-study-schema';
export type { ImagingStudy } from './imaging-study-schema';

export { MedicationSchema } from './medication-schema';
export type { Medication } from './medication-schema';

export { MedicationDispenseSchema } from './medication-dispense-schema';
export type { MedicationDispense } from './medication-dispense-schema';

export { MedicationAdministrationSchema } from './medication-administration-schema';
export type { MedicationAdministration } from './medication-administration-schema';

export { MedicationStatementSchema } from './medication-statement-schema';
export type { MedicationStatement } from './medication-statement-schema';

export { CarePlanSchema } from './care-plan-schema';
export type { CarePlan } from './care-plan-schema';

export { GoalSchema } from './goal-schema';
export type { Goal } from './goal-schema';

export { ServiceRequestSchema } from './service-request-schema';
export type { ServiceRequest } from './service-request-schema';

export { ImmunizationSchema } from './immunization-schema';
export type { Immunization } from './immunization-schema';

export { LocationSchema } from './location-schema';
export type { Location } from './location-schema';

export { CoverageSchema } from './coverage-schema';
export type { Coverage } from './coverage-schema';

export { AppointmentSchema } from './appointment-schema';
export type { Appointment } from './appointment-schema';

/**
 * Regional Specializations
 */
export * as KSA from './ksa';
