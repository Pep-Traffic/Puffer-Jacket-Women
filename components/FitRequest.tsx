"use client";

import { useState } from "react";
import { trackFormSubmission } from "@/lib/ghl";

// The fit request goes to GoHighLevel as a contact with the fit answers in
// custom fields. Field keys match the fields created in the GHL sub-account.
export default function FitRequest() {
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const d = new FormData(form);
    const get = (name: string) => String(d.get(name) ?? "");

    setStatus("sending");
    const ok = await trackFormSubmission({
      formId: "Fit Request",
      formData: {
        first_name: get("first"),
        last_name: get("last"),
        email: get("email"),
        phone: get("phone"),
        "contact.fit_height_and_usual_size": get("size"),
        "contact.fit_piece_wanted": get("piece"),
        "contact.fit_coldest_weather": get("weather"),
        "contact.fit_notes": get("notes"),
      },
      formLabels: {
        first_name: "First Name",
        last_name: "Last Name",
        email: "Email Address",
        phone: "Phone Number",
        "contact.fit_height_and_usual_size": "Height and usual size",
        "contact.fit_piece_wanted": "Piece you want",
        "contact.fit_coldest_weather": "Coldest weather you plan to wear it in",
        "contact.fit_notes": "Anything else",
      },
    });

    if (ok) {
      form.reset();
      setStatus("sent");
    } else {
      setStatus("error");
    }
  }

  return (
    <form className="fit-form" onSubmit={onSubmit}>
      <div className="fit-form__row">
        <label>
          First name
          <input name="first" required autoComplete="given-name" />
        </label>
        <label>
          Last name
          <input name="last" required autoComplete="family-name" />
        </label>
      </div>
      <div className="fit-form__row">
        <label>
          Email address
          <input name="email" type="email" required autoComplete="email" />
        </label>
        <label>
          Phone number
          <input name="phone" type="tel" required autoComplete="tel" placeholder="+1 555 000 0000" />
        </label>
      </div>
      <div className="fit-form__row">
        <label>
          Height and usual size
          <input name="size" placeholder="For example 168 cm, size M" />
        </label>
        <label>
          Piece you want
          <select name="piece" defaultValue="Long sleeve puffer">
            <option>Long sleeve puffer</option>
            <option>Sleeveless vest</option>
            <option>Cap or hat</option>
            <option>Accessories</option>
          </select>
        </label>
      </div>
      <label>
        Coldest weather you plan to wear it in
        <select name="weather" defaultValue="Cold, around freezing">
          <option>Cool, above 10 C</option>
          <option>Cold, around freezing</option>
          <option>Very cold, below -10 C</option>
        </select>
      </label>
      <label>
        Anything else
        <textarea name="notes" rows={3} />
      </label>
      <button type="submit" className="btn" disabled={status === "sending"}>
        {status === "sending" ? "Sending..." : "Send fit request"}
      </button>
      <p className="fit-form__note" role="status">
        {status === "sent"
          ? "Thank you. We have your fit request and will reply personally."
          : status === "error"
            ? "We could not send your request. Please check your connection and try again."
            : "We reply personally to every fit request."}
      </p>
    </form>
  );
}
