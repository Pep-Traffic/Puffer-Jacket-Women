import Script from "next/script";
import { ghl } from "@/lib/ghl";

// The GoHighLevel booking calendar, embedded as the widget provides it. The
// embed script resizes the frame to fit the calendar.
export default function BookingCalendar() {
  return (
    <div className="booking">
      <iframe
        src={ghl.bookingWidgetSrc}
        title="Book a time"
        allow="payment"
        scrolling="no"
        style={{ width: "100%", border: "none", overflow: "hidden", minHeight: 560 }}
        id="6pSTHSb3mIMH6UJ00RtL_1796513641312"
      />
      <Script src={ghl.bookingEmbedSrc} strategy="lazyOnload" />
    </div>
  );
}
