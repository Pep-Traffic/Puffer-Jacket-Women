"use client";

import { useState, type FormEvent } from "react";
import { ArrowRight, EnvelopeSimple } from "@phosphor-icons/react";
import { t, type Locale } from "@/lib/i18n";
import { trackFormSubmission } from "@/lib/ghl";

// Sign-ups go to GoHighLevel as a contact, tagged with the form they came from.
export default function NewsletterForm({ lang = "en" }: { lang?: Locale }) {
  const s = t(lang);
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const email = String(new FormData(form).get("email") ?? "");

    setStatus("sending");
    const ok = await trackFormSubmission({
      formId: "Join the Circle",
      formData: { email },
      formLabels: { email: "Email Address" },
    });

    if (ok) {
      form.reset();
      setStatus("sent");
    } else {
      setStatus("error");
    }
  }

  return (
    <form className="ft-join__form" onSubmit={onSubmit}>
      <label className="ft-join__field">
        <span className="sr-only">{s.emailPlaceholder}</span>
        <EnvelopeSimple size={20} aria-hidden="true" />
        <input name="email" type="email" required autoComplete="email" placeholder={s.emailPlaceholder} />
      </label>
      <button type="submit" className="ft-join__submit" disabled={status === "sending"}>
        {status === "sending" ? s.sending : s.subscribe} <ArrowRight size={18} aria-hidden="true" />
      </button>
      <p className="ft-join__status" role="status">
        {status === "sent" ? s.subscribed : status === "error" ? s.subscribeError : ""}
      </p>
    </form>
  );
}
