import type { RegistrationData } from "./types";

// ============ ADMISSION PORTAL — REGION / TOWNSHIP DATA ============
// Backs the Region/State + Township cascading selects in the Personal
// Information field group (onboarding, registration wizard, profile edit).
// "Other" is appended to both lists so a student living outside this table
// can type their own location instead of being forced to pick from it.

export const OTHER_LOCATION = "Other";

export const MM_LOCATIONS: Record<string, string[]> = {
  Ayeyarwady: ["Pathein", "Hinthada", "Myaungmya", "Labutta", "Maubin", "Pyapon"],
  Bago: ["Bago", "Pyay", "Taungoo", "Thanatpin", "Nyaunglebin"],
  Magway: ["Magway", "Pakokku", "Minbu", "Chauk", "Yenangyaung"],
  Mandalay: ["Mandalay", "Amarapura", "Pyigyitagon", "Meiktila", "Pyin Oo Lwin"],
  Sagaing: ["Sagaing", "Monywa", "Shwebo", "Kalay", "Tamu"],
  Tanintharyi: ["Dawei", "Myeik", "Kawthaung"],
  Yangon: ["Yangon (Downtown)", "Insein", "Hlaing", "Mayangone", "Thingangyun", "North Okkalapa", "South Okkalapa", "Dagon"],
  Chin: ["Hakha", "Falam", "Mindat", "Tedim", "Matupi"],
  Kachin: ["Myitkyina", "Bhamo", "Putao", "Mohnyin"],
  Kayah: ["Loikaw", "Demoso", "Bawlakhe"],
  Kayin: ["Hpa-An", "Myawaddy", "Kawkareik", "Hlaingbwe"],
  Mon: ["Mawlamyine", "Thaton", "Ye", "Mudon"],
  Rakhine: ["Sittwe", "Kyaukphyu", "Mrauk-U", "Maungdaw"],
  Shan: ["Taunggyi", "Lashio", "Kengtung", "Muse", "Nyaungshwe"],
  Naypyidaw: ["Zabuthiri", "Pobbathiri", "Ottarathiri", "Pyinmana", "Lewe"],
};

/** Every selectable Region/State, in prototype order, with "Other" last. */
export const regions: string[] = [...Object.keys(MM_LOCATIONS), OTHER_LOCATION];

/** Townships for a region, with "Other" last. Empty when the region isn't in
 * the table (including "Other" and a blank region), which is what drives the
 * free-text township input instead. */
export function townshipsFor(region: string): string[] {
  const townships = MM_LOCATIONS[region];
  if (!townships) return [];
  return [...townships, OTHER_LOCATION];
}

/** The four location inputs a Personal Information form can hold, kept narrow
 * so read-only panels can format a location without the whole profile. */
export type LocationFields = Pick<RegistrationData, "region" | "township" | "townshipOther" | "locationOther">;

/** Collapses the region/township/escape-hatch inputs into one display string:
 * "Insein, Yangon", the typed township, or the typed location when the region
 * itself is "Other". */
export function formatLocation(loc: LocationFields): string {
  if (!loc.region) return "";
  if (loc.region === OTHER_LOCATION) return loc.locationOther;
  const township = loc.township === OTHER_LOCATION ? loc.townshipOther : loc.township;
  return township ? `${township}, ${loc.region}` : loc.region;
}
