export interface StepPrivacyAgreementProps {
  checked: boolean;
  onChange: (value: boolean) => void;
  readOnly?: boolean;
}

const PolicyBox = (props: { title: string; children: string }) => (
  <div class="mb-4 rounded-[10px] border-[1.5px] border-border bg-[#FAFCFD] p-[20px_22px]">
    <h4 class="mb-2 text-[13.5px] font-bold text-blue">{props.title}</h4>
    <p class="text-[12.5px] leading-[1.75] text-ink-soft">{props.children}</p>
  </div>
);

export default function StepPrivacyAgreement(props: StepPrivacyAgreementProps) {
  return (
    <div>
      <PolicyBox title="Terms of Application">
        By submitting this application, you confirm that all information provided is true and accurate to the best
        of your knowledge. False information may result in disqualification.
      </PolicyBox>
      <PolicyBox title="Privacy Notice">
        Your personal data will be used solely for the purpose of processing your admission application and will be
        handled in accordance with the university's data protection policy.
      </PolicyBox>
      <PolicyBox title="University Policy">
        Applicants are expected to comply with all academic and conduct policies of MNOU throughout the admission and
        enrollment process.
      </PolicyBox>
      <label class="flex items-start gap-[10px] rounded-[8px] border-[1.5px] border-border bg-blue-tint p-4">
        <input
          type="checkbox"
          class="mt-[2px] h-4 w-4 shrink-0 accent-blue"
          checked={props.checked}
          disabled={props.readOnly}
          onChange={(e) => props.onChange(e.currentTarget.checked)}
        />
        <span class="text-[13px] leading-[1.6] text-ink">
          I have read and agree to the Terms of Application, Privacy Notice, and University Policy.
        </span>
      </label>
    </div>
  );
}
