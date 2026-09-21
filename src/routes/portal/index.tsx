import PortalLayout from "~/components/portal/PortalLayout";
import AdmissionProcessDiagram from "~/components/portal/home/AdmissionProcessDiagram";
import FaqAccordion from "~/components/portal/home/FaqAccordion";
import InfoCardGrid from "~/components/portal/home/InfoCardGrid";
import ProgramGrid from "~/components/portal/home/ProgramGrid";
import { faqData } from "~/data/admission";

export default function PortalHomeRoute() {
  return (
    <PortalLayout title="Welcome to the University Admissions Portal">
      <div class="mb-7 text-center">
        <h2 class="mb-3 text-[26px] font-extrabold text-blue">Available Programs</h2>
        <p class="text-[14.5px] leading-[1.7] text-ink-soft">Apply directly to one of our currently open programs below.</p>
      </div>
      <ProgramGrid class="mb-12" />

      <div class="mb-9 text-center">
        <h2 class="mb-3 text-[26px] font-extrabold text-blue">Admission Process</h2>
        <p class="text-[14.5px] leading-[1.7] text-ink-soft">Six simple stages take you from application to enrollment.</p>
      </div>
      <div class="mb-16">
        <AdmissionProcessDiagram />
      </div>

      <div class="mx-auto mb-14 max-w-[680px] text-center">
        <h2 class="mb-3 text-[26px] font-extrabold text-blue">Your Path to Academic Excellence Starts Here</h2>
        <p class="text-[14.5px] leading-[1.7] text-ink-soft">
          MNOU offers a transparent, structured admission process supported by dedicated staff at every stage — from
          application to enrollment. Explore programs, track your status, and manage your documents in one place.
        </p>
      </div>

      <div class="mb-16">
        <InfoCardGrid />
      </div>

      <div class="mb-7 text-center">
        <h2 class="text-[26px] font-extrabold text-blue">Frequently Asked Questions</h2>
      </div>
      <FaqAccordion items={faqData} />
    </PortalLayout>
  );
}
