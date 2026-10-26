import { Show } from "solid-js";
import type { FileAttachment, FileKey, RegistrationData } from "~/data/admission";
import { fileDefs, formatLocation } from "~/data/admission";
import DocumentGrid from "./DocumentGrid";
import { ReviewGroup, ReviewRow } from "./ReviewGroup";

function fmtDate(value: string): string {
  if (!value) return "";
  const d = new Date(`${value}T00:00:00`);
  return Number.isNaN(d.getTime()) ? value : d.toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric" });
}

export interface StepReviewProps {
  data: RegistrationData;
  programName: string;
  disabilityYes: boolean;
  cdmYes: boolean | null;
  files: Partial<Record<FileKey, FileAttachment>>;
  certifyChecked: boolean;
  onCertifyChange: (value: boolean) => void;
  onEditStep: (step: number) => void;
  onPreview: (key: FileKey) => void;
  readOnly?: boolean;
}

export default function StepReview(props: StepReviewProps) {
  const d = () => props.data;

  const docs = () => {
    const items: { key: FileKey; label: string; file: FileAttachment | null | undefined }[] = [
      { key: "academic", label: fileDefs.academic.label, file: props.files.academic },
    ];
    if (props.disabilityYes) items.push({ key: "disability", label: fileDefs.disability.label, file: props.files.disability });
    if (props.cdmYes === true) items.push({ key: "cdm", label: fileDefs.cdm.label, file: props.files.cdm });
    items.push({ key: "payment", label: fileDefs.payment.label, file: props.files.payment });
    return items;
  };

  return (
    <div>
      <p class="-mt-2 mb-4 text-[12.5px] leading-[1.7] text-ink-soft">
        Please check your information and attached files before submitting. Use "Edit" to change any section.
      </p>

      <ReviewGroup title="Personal Information" onEdit={() => props.onEditStep(1)}>
        <ReviewRow label="Full Name (Myanmar)" value={d().mmName} />
        <ReviewRow label="Full Name (English)" value={d().enName} />
        <ReviewRow label="Nationality" value={d().nationality} />
        <ReviewRow label="Gender" value={d().gender} />
        <ReviewRow label="NRC / National ID Number" value={d().nrc} />
        <ReviewRow label="Birthday" value={fmtDate(d().birthday)} />
        <ReviewRow label="Telegram Username" value={d().telegram} />
        <ReviewRow label="Current Location" value={formatLocation(d())} />
      </ReviewGroup>

      <ReviewGroup title="Guardian Information" onEdit={() => props.onEditStep(2)}>
        <ReviewRow label="Guardian Name (Myanmar)" value={d().gMmName} />
        <ReviewRow label="Guardian Name (English)" value={d().gEnName} />
        <ReviewRow label="NRC / National ID Number" value={d().gNrc} />
        <ReviewRow label="Relationship" value={d().relationship} />
      </ReviewGroup>

      <ReviewGroup title="Academic Information" onEdit={() => props.onEditStep(3)}>
        <ReviewRow label="Type of Institution" value={d().institutionType} />
        <ReviewRow label="Last Attended School / Institution" value={d().lastSchool} />
        <ReviewRow label="Last Academic Year Attended" value={d().lastYear} />
        <ReviewRow label="Previous Degree" value={d().previousDegree} />
        <ReviewRow label="Intended Program / Major" value={props.programName} />
      </ReviewGroup>

      <ReviewGroup title="Additional Information" onEdit={() => props.onEditStep(4)}>
        <ReviewRow label="Disability Support" value={props.disabilityYes ? "Requested" : "Not requested"} />
        <Show when={props.disabilityYes}>
          <ReviewRow label="Special Requirements" value={d().special} />
        </Show>
        <ReviewRow label="CDM Student" value={props.cdmYes === true ? "Yes" : props.cdmYes === false ? "No" : undefined} />
      </ReviewGroup>

      <ReviewGroup title="Payment" onEdit={() => props.onEditStep(5)}>
        <ReviewRow label="Application / Admission Fee" value="5,000 MMK" />
        <ReviewRow label="Payment Slip" value={props.files.payment ? "Attached" : undefined} />
      </ReviewGroup>

      <ReviewGroup title="Attached Documents">
        <DocumentGrid items={docs()} onPreview={props.onPreview} />
      </ReviewGroup>

      <label class="flex items-start gap-[10px] rounded-[8px] border-[1.5px] border-border bg-blue-tint p-4">
        <input
          type="checkbox"
          class="mt-[2px] h-4 w-4 shrink-0 accent-blue"
          checked={props.certifyChecked}
          disabled={props.readOnly}
          onChange={(e) => props.onCertifyChange(e.currentTarget.checked)}
        />
        <span class="text-[13px] leading-[1.6] text-ink">
          I hereby certify that all student information provided is true and correct.
        </span>
      </label>
    </div>
  );
}
