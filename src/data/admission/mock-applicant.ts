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
