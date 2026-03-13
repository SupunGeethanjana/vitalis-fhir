import { ObservationSchema, KSA } from 'vitalis-fhir/r4';

/**
 * 🔬 Basic Observation Validation
 */
function runObservationDemo() {
    const rawData = {
        resourceType: "Observation",
        status: "final",
        code: {
            coding: [{ system: "http://loinc.org", code: "8867-4", display: "Heart rate" }]
        },
        valueQuantity: { value: 75, unit: "beats/minute" }
    };

    console.log("\n--- 🔬 Basic Observation Demo ---");
    const result = ObservationSchema.safeParse(rawData);
    if (result.success) {
        console.log("✅ Observation Validated Successfully!");
    } else {
        console.error("❌ Observation Validation Failed:", result.error.format());
    }
}

/**
 * 🇸🇦 Saudi Core (KSA-Core / NPHIES) Validation
 */
function runKSADemo() {
    console.log("\n--- 🇸🇦 Saudi Core (KSA-Core) Demo ---");

    const validSaudiPatient = {
        resourceType: 'Patient',
        identifier: [
            { system: KSA.SaudiSystems.NationalID, value: '1023456789' } // Starts with 1
        ],
        name: [{ family: 'Al-Anzi', given: ['Fahad'] }],
        gender: 'male'
    };

    const ksaResult = KSA.SaudiPatientSchema.safeParse(validSaudiPatient);
    if (ksaResult.success) {
        console.log('✅ Saudi Patient Validated (National ID detected)');
    }

    const invalidSaudiPatient = {
        resourceType: 'Patient',
        identifier: [
            { system: KSA.SaudiSystems.NationalID, value: '2023456789' } // Error: National ID must start with 1
        ],
        name: [{ family: 'Al-Otaibi', given: ['Saud'] }]
    };

    const failResult = KSA.SaudiPatientSchema.safeParse(invalidSaudiPatient);
    if (!failResult.success) {
        console.log('❌ Saudi Validation Catch:', failResult.error.errors[0].message);
    }
}

runObservationDemo();
runKSADemo();
