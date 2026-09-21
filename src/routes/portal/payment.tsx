import { useNavigate } from "@solidjs/router";
import PortalLayout from "~/components/portal/PortalLayout";
import Badge from "~/components/ui/Badge";
import Button from "~/components/ui/Button";
import { showToast } from "~/components/ui/Toast";

const cellClass = "border-[1.5px] border-border p-[10px_14px]";

export default function PortalPaymentRoute() {
  const navigate = useNavigate();

  return (
    <PortalLayout title="Payment / Receipt">
      <div class="mb-1 text-[22px] font-extrabold text-blue">Payment / Receipt</div>
      <p class="mb-5 text-[14px] leading-[1.6] text-ink-soft">
        Please note that payment verification may take approximately 3–5 business days to be processed and reflected
        as Completed in the system.
      </p>

      <div class="mb-5 overflow-x-auto">
        <table class="w-full min-w-[560px] border-collapse text-[13px]">
          <thead>
            <tr class="bg-blue-tint">
              <th class={cellClass + " text-left"}>No</th>
              <th class={cellClass + " text-left"}>List</th>
              <th class={cellClass + " text-left"}>Amount</th>
              <th class={cellClass + " text-left"}>Upload Receipt</th>
              <th class={cellClass + " text-left"}>Status</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td class={cellClass}>1</td>
              <td class={cellClass}>Admission Fees</td>
              <td class={cellClass}>5,000 MMK</td>
              <td class={cellClass}>
                <Button variant="outline" size="sm" onClick={() => showToast("Receipt downloaded")}>
                  Download receipt
                </Button>
              </td>
              <td class={cellClass}>
                <Badge variant="green">Succeeded</Badge>
              </td>
            </tr>
            <tr>
              <td class={cellClass}>2</td>
              <td class={cellClass}>Programme Fees</td>
              <td class={cellClass}>30,000 MMK</td>
              <td class={cellClass}>
                <Button variant="outline" size="sm" onClick={() => showToast("Receipt uploaded")}>
                  Upload file here
                </Button>
              </td>
              <td class={cellClass}>
                <Badge variant="orange">Pending</Badge>
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <p class="mb-5 text-[11.5px] text-ink-soft">
        Kindly ensure that the payment details submitted are accurate. If your payment status has not been updated
        after 5 business days, please contact the Admissions Office and provide proof of payment for further
        assistance.
      </p>
      <Button variant="outline" onClick={() => navigate("/portal/status")}>
        Back
      </Button>
    </PortalLayout>
  );
}
