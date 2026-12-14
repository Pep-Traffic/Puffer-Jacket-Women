import type { Metadata } from "next";
import Split from "@/components/Split";
import Breadcrumbs from "@/components/Breadcrumbs";
import BulkRequest from "@/components/BulkRequest";
import JsonLd from "@/components/JsonLd";
import { Reveal } from "@/components/Motion";
import { pageMetadata } from "@/lib/metadata";
import { breadcrumbSchema } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Bulk orders for women's puffer jackets",
  description:
    "Bulk orders of women's puffer jackets, vests and caps from 6 pieces. Send your styles, colours and sizes and we reply with a quote and delivery terms.",
  path: "/bulk",
});

const crumbs = [
  { name: "Home", path: "/" },
  { name: "Bulk orders", path: "/bulk" },
];

const steps = [
  {
    title: "Send your mix",
    body: "Tell us the styles, colours and size split you need. The minimum order is 6 pieces.",
  },
  {
    title: "Get a quote",
    body: "We reply personally with a price for your quantity, plus delivery terms for your country.",
  },
  {
    title: "Confirm the order",
    body: "Once you accept the quote, we confirm the order and the delivery timeline with you.",
  },
];

export default function BulkPage() {
  return (
    <>
      <div className="container crumb-row">
        <Breadcrumbs items={crumbs} />
      </div>

      <section className="container intro" aria-labelledby="bulk-heading">
        <Reveal>
          <h1 id="bulk-heading">
            <Split>Bulk orders</Split>
          </h1>
          <p className="hero__lede">
            Buying for a team, a boutique or a gift order? Bulk orders start at 6 pieces. Tell us what you need and we
            reply personally with a quote.
          </p>
        </Reveal>
      </section>

      <section className="section" aria-labelledby="bulk-steps-heading">
        <div className="container">
          <Reveal className="section-intro">
            <h2 id="bulk-steps-heading">
              <Split>How bulk ordering works</Split>
            </h2>
          </Reveal>
          <ol className="steps">
            {steps.map((step, i) => (
              <li key={step.title}>
                <Reveal delay={0.05 * i}>
                  <h3>{step.title}</h3>
                  <p>{step.body}</p>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section section--tint" aria-labelledby="bulk-form-heading">
        <div className="container">
          <Reveal className="section-intro">
            <h2 id="bulk-form-heading">
              <Split>Request a bulk quote</Split>
            </h2>
            <p>Fill in the form and we will reply by email. Orders start at 6 pieces.</p>
          </Reveal>
          <Reveal delay={0.1}>
            <BulkRequest />
          </Reveal>
        </div>
      </section>

      <JsonLd data={breadcrumbSchema(crumbs)} />
    </>
  );
}
