import Button from "~/components/ui/Button";
import type { RegistrationData } from "~/data/admission";

function fmtDate(value: string): string {
  if (!value) return "";
  const d = new Date(`${value}T00:00:00`);
  return Number.isNaN(d.getTime()) ? value : d.toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric" });
}

function initials(name: string): string {
  return name
    .trim()
    .split(/\s+/)
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
}

export default function ProfileHeader(props: { profile: RegistrationData; onEdit: () => void }) {
  return (
    <div class="mb-8 flex flex-wrap items-center gap-[22px] rounded-[10px] border-[1.5px] border-border bg-blue-tint p-6 max-sm:p-[18px_16px]">
      <div class="flex h-[82px] w-[82px] shrink-0 items-center justify-center rounded-full border-[1.5px] border-blue bg-white text-title-lg font-extrabold text-blue">
        {initials(props.profile.enName || "?")}
      </div>
      <div class="flex min-w-0 flex-1 flex-col gap-[6px] text-label">
        <div>
          <span class="text-ink-soft">Full Name (English) — </span>
          <b class="text-ink">{props.profile.enName}</b>
        </div>
        <div>
          <span class="text-ink-soft">D.O.B — </span>
          <b class="text-ink">{fmtDate(props.profile.birthday)}</b>
        </div>
        <div>
          <span class="text-ink-soft">Email — </span>
          <b class="text-ink">{props.profile.email}</b>
        </div>
      </div>
      <Button size="sm" class="shrink-0" onClick={props.onEdit}>
        Edit
      </Button>
    </div>
  );
}
