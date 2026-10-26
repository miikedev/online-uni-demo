import type { FileAttachment, RegistrationData } from "./types";

// Fixed mock "signed-in student" identity, used by the Status and Profile
// screens in place of a real authenticated session/profile API.
export interface MockApplicant {
  id: string;
  displayName: string;
  fieldOfStudy: string;
  batch: string;
}

export const mockApplicant: MockApplicant = {
  id: "MNOU-00239",
  displayName: "KYAW KYAW",
  fieldOfStudy: "Computer Science",
  batch: "B-05/2026",
};

export const admissionCycle = {
  openingDate: "1 March 2026",
  closingDate: "31 May 2026, 11:59pm",
};

/** Pre-filled mock "My Profile" content — a RegistrationData shape, since
 * the Profile page reuses the same Personal/Guardian/Academic field groups
 * as the registration wizard. Independent of any submitted application. */
export const mockProfile: RegistrationData = {
  mmName: "ကျော်ကျော်",
  enName: "Kyaw Kyaw",
  nationality: "Myanmar",
  gender: "Male",
  nrc: "5/KaLaTa(N)123456",
  birthday: "2005-05-12",
  telegram: "@kyawkyaw",
  region: "Yangon",
  township: "Yangon (Downtown)",
  townshipOther: "",
  locationOther: "",
  email: "kyawkyaw@example.com",
  gMmName: "ကျော်ဝင်း",
  gEnName: "Kyaw Win",
  gNrc: "5/KaLaTa(N)654321",
  relationship: "Father",
  institutionType: "Public",
  lastSchool: "Yangon University",
  lastYear: "2022–2024",
  previousDegree: "High School Diploma",
  disabilityType: "",
  canSelfAnswer: "",
  needsAnswerAssistance: "",
  special: "",
};

export const mockProfileFile: FileAttachment = {
  name: "Academic_Transcript.pdf",
  size: 245 * 1024,
  isImage: false,
  url: "#",
};
