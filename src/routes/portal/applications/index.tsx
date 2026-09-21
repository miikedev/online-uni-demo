import PortalLayout from "~/components/portal/PortalLayout";
import ProgramGrid from "~/components/portal/home/ProgramGrid";

export default function PortalApplicationsRoute() {
  return (
    <PortalLayout title="Explore Our Academic Programs">
      <div class="mb-1 text-[22px] font-extrabold text-blue">MNOU Student Admission System</div>
      <p class="mb-7 text-[14px] leading-[1.6] text-ink-soft">Please select the type that you would like to apply for.</p>
      <ProgramGrid />
    </PortalLayout>
  );
}
