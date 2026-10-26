import { z } from "zod";
import { OTHER_LOCATION } from "./locations";
import type { RegistrationData } from "./types";

// ============ ADMISSION PORTAL — VALIDATION SCHEMAS ============
// Zod schemas for the required-field checks the portal forms run when the
// student presses "Next". They are shared by the Google onboarding wizard
// and the registration wizard, so both enforce the same rules.
//
// Convention: a field's Zod message is its display label. Callers surface the
// collected messages directly ("Please fill in: Gender, Region/State"), which
// keeps the label next to the rule instead of in a second lookup table.

/** A required value. `.trim()` means a whitespace-only entry doesn't pass. */
const required = (label: string) => z.string().trim().min(1, label);

/** Not required by this step — present so the shape stays strict. */
const optional = () => z.string();

/** Step 1 · Personal Information. */
export const personalSchema = z
  .object({
    mmName: required("Full Name (Myanmar)"),
    enName: required("Full Name (English)"),
    nationality: required("Nationality"),
    gender: required("Gender"),
    birthday: required("Birthday"),
    telegram: required("Telegram Username"),
    region: required("Region/State"),
    township: optional(),
    townshipOther: optional(),
    locationOther: optional(),
  })
  .superRefine((v, ctx) => {
    // Region/State decides what Township means, so it's only required once a
    // region is picked — and the missing region is already reported above.
    if (!v.region) return;
    if (v.region === OTHER_LOCATION) {
      if (!v.locationOther.trim()) {
        ctx.addIssue({ code: "custom", path: ["locationOther"], message: "Enter your location" });
      }
      return;
    }
    if (!v.township) {
      ctx.addIssue({ code: "custom", path: ["township"], message: "Township" });
    } else if (v.township === OTHER_LOCATION && !v.townshipOther.trim()) {
      ctx.addIssue({ code: "custom", path: ["townshipOther"], message: "Please specify Township" });
    }
  });

/** Step 2 · Guardian Information. */
export const guardianSchema = z.object({
  gMmName: required("Guardian Name (Myanmar)"),
  gEnName: required("Guardian Name (English)"),
  relationship: required("Relationship"),
});

/** Step 3 · Academic Background. Type of Institution always carries a value
 *  (it defaults to "Public"), but is checked so a cleared select is caught. */
export const academicSchema = z.object({
  institutionType: required("Type of Institution"),
  lastSchool: required("Last Attended School / Institution"),
  lastYear: required("Last Academic Year Attended"),
});

/** Step 4 · Additional Information. The three disability follow-ups are only
 *  required when support was requested; the CDM letter is a file upload and is
 *  gated by the wizard, not here. */
export function additionalSchema(disabilityYes: boolean) {
  return z.object({
    disabilityType: disabilityYes ? required("Type of Disability") : optional(),
    canSelfAnswer: disabilityYes ? required("Are you able to enter the exam independently?") : optional(),
    needsAnswerAssistance: disabilityYes ? required("Do you need assistance in selecting your answers?") : optional(),
  });
}

/** Labels of every required field still empty on `step`, de-duplicated and in
 *  schema order. Empty means the step is valid. */
export function validateOnboardingStep(step: number, data: RegistrationData, disabilityYes: boolean): string[] {
  const schema =
    step === 1 ? personalSchema : step === 2 ? guardianSchema : step === 3 ? academicSchema : additionalSchema(disabilityYes);

  const result = schema.safeParse(data);
  if (result.success) return [];
  return [...new Set(result.error.issues.map((issue) => issue.message))];
}

export function validateRegistrationStep(step: number, data: RegistrationData, disabilityYes: boolean): string[] {
  // Match the registration wizard's step numbering: 1=Personal, 2=Guardian, 3=Academic, 4=Additional
  const schema =
    step === 1 ? personalSchema : step === 2 ? guardianSchema : step === 3 ? academicSchema : additionalSchema(disabilityYes);

  const result = schema.safeParse(data);
  if (result.success) return [];
  return [...new Set(result.error.issues.map((issue) => issue.message))];
}
