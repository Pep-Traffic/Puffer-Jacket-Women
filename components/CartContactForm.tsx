"use client";

import { useState } from "react";
import { trackFormSubmission } from "@/lib/ghl";
import { useCart } from "./CartProvider";

// Collects the shopper's name, email and phone from the cart and sends them to
// GoHighLevel with a summary of the bag. Standard fields are contact fields.
// "contact.cart_summary" must exist in the GHL sub-account with this key.
export default function CartContactForm() {
  const { items } = useCart();
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const d = new FormData(form);
    const get = (name: string) => String(d.get(name) ?? "");

    const summary = items
      .map((item) => `${item.name} (${item.colour}, size ${item.size}) x ${item.qty}`)
      .join("; ");

    setStatus("sending");
    const ok = await trackFormSubmission({
      formId: "Cart Contact",
      formData: {
        first_name: get("first"),
        last_name: get("last"),
        email: get("email"),
        phone: get("phone"),
        "contact.cart_summary": summary,
      },
      formLabels: {
        first_name: "First Name",
        last_name: "Last Name",
        email: "Email Address",
        phone: "Phone Number",
        "contact.cart_summary": "Bag contents",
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
    <form className="fit-form" onSubmit={onSubmit} style={{ marginTop: 40 }}>
      <p className="label">Your details</p>
      <p className="muted" style={{ marginTop: 8, fontSize: 14 }}>
        Leave your name, email and phone number and we will get back to you about your bag.
      </p>
      <div className="fit-form__row" style={{ marginTop: 20 }}>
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
      <button type="submit" className="btn" disabled={status === "sending" || items.length === 0}>
        {status === "sending" ? "Sending..." : "Send my details"}
      </button>
      <p className="fit-form__note" role="status">
        {status === "sent"
          ? "Thank you. We have your details and will be in touch about your bag."
          : status === "error"
            ? "We could not send your details. Please check your connection and try again."
            : ""}
      </p>
    </form>
  );
}
