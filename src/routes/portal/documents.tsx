import { useNavigate } from "@solidjs/router";
import { For } from "solid-js";
import PortalLayout from "~/components/portal/PortalLayout";
import Badge from "~/components/ui/Badge";
import Button from "~/components/ui/Button";
import { showToast } from "~/components/ui/Toast";
import type { BadgeVariant } from "~/components/ui/Badge";

interface DocumentRow {
  name: string;
  ext: string;
  status: string;
  variant: BadgeVariant;
}

const documentsData: DocumentRow[] = [
  { name: "Photo *", ext: "jpg, png, jpeg", status: "Succeeded", variant: "green" },
  { name: "Academic Records *", ext: "pdf", status: "Pending", variant: "orange" },
  { name: "CDM Recognition Letter *", ext: "pdf", status: "Try Again", variant: "red" },
  { name: "Major Required Documents *", ext: "pdf", status: "Try Again", variant: "red" },
];

const cellClass = "border-[1.5px] border-border p-[10px_14px]";

export default function PortalDocumentsRoute() {
  const navigate = useNavigate();

  return (
    <PortalLayout title="Attach Documents for Application">
      <div class="mb-1 text-[22px] font-extrabold text-blue">Attach Documents for Application</div>
      <p class="mb-5 text-[14px] leading-[1.6] text-ink-soft">Items marked with * require file attachments.</p>

      <div class="mb-5 overflow-x-auto">
        <table class="w-full min-w-[560px] border-collapse text-[13px]">
          <thead>
            <tr class="bg-blue-tint">
              <th class={cellClass + " text-left"}>No</th>
              <th class={cellClass + " text-left"}>List</th>
              <th class={cellClass + " text-left"}>File extension</th>
              <th class={cellClass + " text-left"}>Attach file</th>
              <th class={cellClass + " text-left"}>Status</th>
            </tr>
          </thead>
          <tbody>
            <For each={documentsData}>
              {(doc, i) => (
                <tr>
                  <td class={cellClass}>{i() + 1}</td>
                  <td class={cellClass}>{doc.name}</td>
                  <td class={cellClass}>{doc.ext}</td>
                  <td class={cellClass}>
                    <Button variant="outline" size="sm" onClick={() => showToast(`${doc.name.replace(" *", "")} uploaded`)}>
                      Upload file here
                    </Button>
                  </td>
                  <td class={cellClass}>
                    <Badge variant={doc.variant}>{doc.status}</Badge>
                  </td>
                </tr>
              )}
            </For>
          </tbody>
        </table>
      </div>

      <p class="mb-5 text-[11.5px] text-ink-soft">The PDF document must not exceed 4MB in size.</p>
      <Button variant="outline" onClick={() => navigate("/portal/status")}>
        Back
      </Button>
    </PortalLayout>
  );
}
