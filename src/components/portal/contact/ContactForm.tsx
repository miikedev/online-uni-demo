import { For, createSignal } from "solid-js";
import Button from "~/components/ui/Button";
import Field, { fieldControlClass, fieldSelectClass } from "~/components/ui/Field";
import { showToast } from "~/components/ui/Toast";
import { contactSubjects } from "~/data/admission";

function resetForm(
  setName: (v: string) => void,
  setEmail: (v: string) => void,
  setSubject: (v: string) => void,
  setMessage: (v: string) => void,
) {
  setName("");
  setEmail("");
  setSubject(contactSubjects[0]);
  setMessage("");
}

export default function ContactForm() {
  const [name, setName] = createSignal("");
  const [email, setEmail] = createSignal("");
  const [subject, setSubject] = createSignal(contactSubjects[0]);
  const [message, setMessage] = createSignal("");

  const submit = (e: SubmitEvent) => {
    e.preventDefault();
    showToast("Message sent to Admission Office");
    resetForm(setName, setEmail, setSubject, setMessage);
  };

  return (
    <div>
      <div class="mb-4 text-body-lg font-extrabold text-blue">Contact Form</div>
      <form
        onSubmit={submit}
        class="flex max-w-[640px] flex-col gap-[18px] rounded-[12px] border-[1.5px] border-border p-[36px_40px] max-sm:p-6"
      >
        <Field label="Name" required>
          <input
            class={fieldControlClass}
            type="text"
            placeholder="Enter your full name"
            value={name()}
            required
            onInput={(e) => setName(e.currentTarget.value)}
          />
        </Field>
        <Field label="Email" required>
          <input
            class={fieldControlClass}
            type="email"
            placeholder="Enter your email address"
            value={email()}
            required
            onInput={(e) => setEmail(e.currentTarget.value)}
          />
        </Field>
        <Field label="Subject" required>
          <select
            class={fieldSelectClass}
            value={subject()}
            required
            onChange={(e) => setSubject(e.currentTarget.value)}
          >
            <For each={contactSubjects}>
              {(s) => <option value={s}>{s}</option>}
            </For>
          </select>
        </Field>
        <Field label="Message">
          <textarea
            class={fieldControlClass + " min-h-[110px] resize-y"}
            placeholder="Describe your inquiry"
            value={message()}
            onInput={(e) => setMessage(e.currentTarget.value)}
          />
        </Field>

        <div class="mt-[14px] flex justify-end border-t-[1.5px] border-blue-tint-2 pt-6">
          <Button type="submit">Send Message</Button>
        </div>
      </form>
    </div>
  );
}