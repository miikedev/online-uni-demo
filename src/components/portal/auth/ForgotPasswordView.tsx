import { useNavigate } from "@solidjs/router";
import { createSignal } from "solid-js";
import Button from "~/components/ui/Button";
import Field, { fieldControlClass } from "~/components/ui/Field";
import { showToast } from "~/components/ui/Toast";
import AuthCard from "./AuthCard";

export default function ForgotPasswordView() {
  const navigate = useNavigate();
  const [email, setEmail] = createSignal("");

  const send = () => {
    showToast("Verification link sent to your email");
  };

  return (
    <AuthCard variant="plain" title="Reset Password" subtitle="MNOU Admission Portal">
      <p class="-mt-[6px] text-[13px] leading-[1.7] text-ink-soft">
        Enter the email address associated with your application account. We'll send you a verification link to
        reset your password.
      </p>
      <Field label="Email Address">
        <input
          type="email"
          class={fieldControlClass}
          placeholder="you@example.com"
          value={email()}
          onInput={(e) => setEmail(e.currentTarget.value)}
        />
      </Field>
      <div class="flex justify-between gap-3">
        <Button variant="outline" onClick={() => navigate("/portal/login")}>
          Back
        </Button>
        <Button variant="primary" onClick={send}>
          Send Verification
        </Button>
      </div>
    </AuthCard>
  );
}
