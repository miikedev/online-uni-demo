import PortalLayout from "~/components/portal/PortalLayout";
import ContactForm from "~/components/portal/contact/ContactForm";
import ContactTeamCards from "~/components/portal/contact/ContactTeamCards";

export default function PortalContactRoute() {
  return (
    <PortalLayout title="Contact Us">
      <div class="mb-1 text-[22px] font-extrabold text-blue">Contact Us</div>
      <p class="mb-7 text-[14px] leading-[1.6] text-ink-soft">
        Reach out to our admission or technical support teams, or send us a message directly.
      </p>

      <ContactTeamCards />
      <ContactForm />
    </PortalLayout>
  );
}