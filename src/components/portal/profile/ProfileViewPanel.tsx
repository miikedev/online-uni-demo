import { ReviewGroup, ReviewRow } from "~/components/portal/registration/ReviewGroup";
import type { FileAttachment, RegistrationData } from "~/data/admission";
import { formatLocation } from "~/data/admission";

function fmtDate(value: string): string {
  if (!value) return "";
  const d = new Date(`${value}T00:00:00`);
  return Number.isNaN(d.getTime()) ? value : d.toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric" });
}

export default function ProfileViewPanel(props: { profile: RegistrationData; file: FileAttachment | null }) {
  const p = () => props.profile;

  return (
    <div>
      <ReviewGroup title="Personal Information">
        <ReviewRow label="Full Name (Myanmar)" value={p().mmName} />
        <ReviewRow label="Full Name (English)" value={p().enName} />
        <ReviewRow label="Nationality" value={p().nationality} />
        <ReviewRow label="Gender" value={p().gender} />
        <ReviewRow label="NRC / National ID Number" value={p().nrc} />
        <ReviewRow label="Birthday" value={fmtDate(p().birthday)} />
        <ReviewRow label="Telegram Username" value={p().telegram} />
        <ReviewRow label="Current Location" value={formatLocation(p())} />
      </ReviewGroup>

      <ReviewGroup title="Guardian Information">
        <ReviewRow label="Guardian Name (Myanmar)" value={p().gMmName} />
        <ReviewRow label="Guardian Name (English)" value={p().gEnName} />
        <ReviewRow label="NRC / National ID Number" value={p().gNrc} />
        <ReviewRow label="Relationship" value={p().relationship} />
      </ReviewGroup>

      <ReviewGroup title="Academic Background">
        <ReviewRow label="Type of Institution" value={p().institutionType} />
        <ReviewRow label="Last Attended School / Institution" value={p().lastSchool} />
        <ReviewRow label="Last Academic Year Attended" value={p().lastYear} />
        <ReviewRow label="Previous Degree" value={p().previousDegree} />
        <ReviewRow label="Academic Records" value={props.file?.name} />
      </ReviewGroup>
    </div>
  );
}
