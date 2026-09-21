import FileUpload from "~/components/ui/FileUpload";
import type { FileAttachment } from "~/data/admission";
import { fileDefs } from "~/data/admission";

export interface StepPaymentProps {
  file: FileAttachment | null | undefined;
  onFileAttach: (file: FileAttachment) => void;
  onFileRemove: () => void;
  onFilePreview: () => void;
  onShowQr: (method: "nugpay" | "sdb") => void;
  readOnly?: boolean;
}

const cellClass = "border-[1.5px] border-border p-[10px_14px]";

export default function StepPayment(props: StepPaymentProps) {
  return (
    <div class="flex flex-col gap-[22px]">
      <p class="text-[12.5px] leading-[1.7] text-ink-soft">
        Transfer the application fee to the account below, then attach a clear photo or PDF of your payment slip.
        Payment verification may take approximately 3–5 business days.
      </p>

      <div class="overflow-x-auto">
        <table class="w-full border-collapse text-[13px]">
          <thead>
            <tr class="bg-blue-tint">
              <th class={cellClass + " text-left"}>Fee Type</th>
              <th class={cellClass + " text-left"}>Amount</th>
              <th class={cellClass + " text-left"}>Pay To</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td rowspan={2} class={cellClass}>
                Application / Admission Fee
              </td>
              <td rowspan={2} class={cellClass}>
                <b>5,000 MMK</b>
              </td>
              <td class={cellClass}>
                <b>NUG Pay</b>
                <br />
                <span class="text-ink-soft">MNOU Admission Office</span>
                <br />
                <button type="button" onClick={() => props.onShowQr("nugpay")} class="cursor-pointer font-semibold text-blue-mid">
                  Show QR
                </button>
              </td>
            </tr>
            <tr>
              <td class={cellClass}>
                <b>SDB</b>
                <br />
                <span class="text-ink-soft">MNOU Admission Office — Acc No. 0123-4567-8901</span>
                <br />
                <button type="button" onClick={() => props.onShowQr("sdb")} class="cursor-pointer font-semibold text-blue-mid">
                  Show QR
                </button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <div class="flex flex-col gap-[6px]">
        <label class="text-[13px] font-semibold text-ink">
          Payment Slip Attachment <span class="text-red">*</span>
        </label>
        <FileUpload
          def={fileDefs.payment}
          value={props.file}
          onAttach={props.onFileAttach}
          onRemove={props.onFileRemove}
          onPreview={props.onFilePreview}
          readOnly={props.readOnly}
        />
      </div>
    </div>
  );
}
