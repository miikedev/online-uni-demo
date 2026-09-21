import type { QrPaymentMethod } from "~/data/admission";
import Button from "./Button";
import Modal from "./Modal";

export default function QrPayModal(props: { open: boolean; onClose: () => void; method: QrPaymentMethod | undefined }) {
  return (
    <Modal open={props.open} onClose={props.onClose}>
      <div class="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-blue-tint">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="h-6 w-6 text-blue">
          <rect x="3" y="3" width="7" height="7" />
          <rect x="14" y="3" width="7" height="7" />
          <rect x="3" y="14" width="7" height="7" />
          <path d="M14 14h3v3h-3z" />
          <path d="M18 18h3v3h-3z" />
          <path d="M14 21h3" />
          <path d="M21 14v3" />
        </svg>
      </div>
      <h3 class="mb-2 text-[17px] font-extrabold text-ink">{props.method?.title ?? "Scan to Pay"}</h3>
      <p class="mb-[22px] text-[13.5px] leading-[1.6] text-ink-soft">{props.method?.description}</p>
      <div class="mb-[22px] flex justify-center">
        <svg viewBox="0 0 120 120" width="160" height="160" class="rounded-[8px] border-[1.5px] border-border bg-white">
          <rect x="0" y="0" width="120" height="120" fill="#fff" />
          <g fill="#07466E">
            <rect x="8" y="8" width="28" height="28" />
            <rect x="16" y="16" width="12" height="12" fill="#fff" />
            <rect x="84" y="8" width="28" height="28" />
            <rect x="92" y="16" width="12" height="12" fill="#fff" />
            <rect x="8" y="84" width="28" height="28" />
            <rect x="16" y="92" width="12" height="12" fill="#fff" />
            <rect x="44" y="8" width="8" height="8" />
            <rect x="60" y="8" width="8" height="8" />
            <rect x="44" y="24" width="8" height="8" />
            <rect x="60" y="40" width="8" height="8" />
            <rect x="44" y="44" width="8" height="8" />
            <rect x="76" y="44" width="8" height="8" />
            <rect x="8" y="48" width="8" height="8" />
            <rect x="24" y="52" width="8" height="8" />
            <rect x="8" y="64" width="8" height="8" />
            <rect x="44" y="60" width="8" height="8" />
            <rect x="60" y="64" width="8" height="8" />
            <rect x="44" y="76" width="8" height="8" />
            <rect x="60" y="84" width="8" height="8" />
            <rect x="76" y="76" width="8" height="8" />
            <rect x="92" y="60" width="8" height="8" />
            <rect x="76" y="92" width="8" height="8" />
            <rect x="92" y="92" width="8" height="8" />
            <rect x="108" y="60" width="8" height="8" />
            <rect x="108" y="76" width="8" height="8" />
          </g>
        </svg>
      </div>
      <div class="flex justify-end">
        <Button variant="primary" size="sm" onClick={props.onClose}>
          Done
        </Button>
      </div>
    </Modal>
  );
}
