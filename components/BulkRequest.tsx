"use client";

import { useState } from "react";
import { trackFormSubmission } from "@/lib/ghl";

// The bulk enquiry goes to GoHighLevel the same way the fit request does.
// Standard fields (first_name, last_name, email, phone, company_name) are
// contact fields. The "contact.bulk_*" fields must exist in the GHL
// sub-account with these exact keys, or GHL will not store them.
export default function BulkRequest() {
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const d = new FormData(form);
    const get = (name: string) => String(d.get(name) ?? "");

    setStatus("sending");
    const ok = await trackFormSubmission({
      formId: "Bulk Enquiry",
      formData: {
        first_name: get("first"),
        last_name: get("last"),
        email: get("email"),
        phone: get("phone"),
        company_name: get("company"),
        "contact.bulk_total_pieces": get("pieces"),
        "contact.bulk_piece_type": get("piece"),
        "contact.bulk_delivery_country": get("country"),
        "contact.bulk_notes": get("notes"),
      },
      formLabels: {
        first_name: "First Name",
        last_name: "Last Name",
        email: "Email Address",
        phone: "Phone Number",
        company_name: "Company or team",
        "contact.bulk_total_pieces": "Total pieces (minimum 6)",
        "contact.bulk_piece_type": "Piece type",
        "contact.bulk_delivery_country": "Delivery country",
        "contact.bulk_notes": "Styles, colours and size split",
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
          Company or team (optional)
          <input name="company" autoComplete="organization" />
        </label>
        <label>
          Total pieces (minimum 6)
          <input name="pieces" type="number" min={6} required placeholder="6" />
        </label>
      </div>
      <div className="fit-form__row">
        <label>
          Piece type
          <select name="piece" defaultValue="Mix of styles">
            <option>Mix of styles</option>
            <option>Long sleeve puffer</option>
            <option>Sleeveless vest</option>
            <option>Caps and hats</option>
          </select>
        </label>
        <label>
          Delivery country
          <input name="country" autoComplete="country-name" placeholder="For example Pakistan" />
        </label>
      </div>
      <label>
        Styles, colours and size split
        <textarea name="notes" rows={4} placeholder="For example 2 long sleeve in black, size M and L; 4 vests in olive, sizes S to XL" />
      </label>
      <button type="submit" className="btn" disabled={status === "sending"}>
        {status === "sending" ? "Sending..." : "Request a bulk quote"}
      </button>
      <p className="fit-form__note" role="status">
        {status === "sent"
          ? "Thank you. We have your bulk enquiry and will reply with a quote and delivery terms."
          : status === "error"
            ? "We could not send your enquiry. Please check your connection and try again."
            : "Orders start at 6 pieces. We reply personally with a quote."}
      </p>
    </form>
  );
}
