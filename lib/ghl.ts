// GoHighLevel (GHL) connections for the store.
//
// The tracking id and location id below are public values: the external
// tracking script and the booking widget already expose them in the browser.
// The sub-account API key is secret and is never written into the site.

export const ghl = {
  trackingScriptSrc: "https://link.appointclicks.com/js/external-tracking.js",
  trackingId: "tk_487053ac504641d9ad034db8490b372e",
  locationId: "YUGl5f8NiWsV1Sbbc227",
  eventsEndpoint: "https://backend.leadconnectorhq.com/external-tracking/events",
  bookingWidgetSrc: "https://link.appointclicks.com/widget/booking/6pSTHSb3mIMH6UJ00RtL",
  bookingEmbedSrc: "https://link.appointclicks.com/js/form_embed.js",
};

export type FormFields = Record<string, string>;

// Sends one submitted form to GHL. Resolves true when the request was sent
// without a network error, false when it was not. Field keys are GHL field
// keys: standard contact fields (first_name, last_name, email, phone) or
// custom fields ("contact.<field_key>").
export async function trackFormSubmission({
  formId,
  formData,
  formLabels,
}: {
  formId: string;
  formData: FormFields;
  formLabels: FormFields;
}): Promise<boolean> {
  const ua = navigator.userAgent;
  const payload = {
    type: "external_form_submission",
    timestamp: Date.now(),
    formId,
    formData,
    formLabels,
    url: window.location.href,
    title: document.title,
    path: window.location.pathname,
    userAgent: ua,
    trackingId: ghl.trackingId,
    locationId: ghl.locationId,
    sessionId: crypto.randomUUID(),
    properties: {
      deviceType: /Mobile|Android|iPhone/i.test(ua) ? "mobile" : "desktop",
    },
  };

  try {
    await fetch(ghl.eventsEndpoint, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        version: "2021-07-28",
      },
      body: JSON.stringify(payload),
    });
    return true;
  } catch {
    return false;
  }
}
