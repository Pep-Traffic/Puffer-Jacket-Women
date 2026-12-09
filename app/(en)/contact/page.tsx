import type { Metadata } from "next";
import Split from "@/components/Split";
import Breadcrumbs from "@/components/Breadcrumbs";
import FitRequest from "@/components/FitRequest";
import JsonLd from "@/components/JsonLd";
import { Reveal } from "@/components/Motion";
import { pageMetadata } from "@/lib/metadata";
import { breadcrumbSchema } from "@/lib/seo";
import { site } from "@/lib/site";

export const metadata: Metadata = pageMetadata({
  title: "Contact us about puffer jackets",
  description:
    "Contact Puffer Jacket Women with a question about sizing, fit or a product. Send a fit request and we reply personally.",
  path: "/contact",
});

const crumbs = [
  { name: "Home", path: "/" },
  { name: "Contact", path: "/contact" },
];

export default function ContactPage() {
  return (
    <>
      <div className="container crumb-row">
        <Breadcrumbs items={crumbs} />
      </div>

      <section className="container intro" aria-labelledby="contact-heading">
        <Reveal>
          <h1 id="contact-heading">
            <Split>Contact us</Split>
          </h1>
          <p className="hero__lede">
            Ask about sizing, fit or a product. Tell us what you are planning to wear and where, and we will reply
            personally.
          </p>
          <p>
            Email us at{" "}
            <a href={`mailto:${site.contactEmail}`} className="textlink">
              {site.contactEmail}
            </a>
            , or send the form below.
          </p>
        </Reveal>
      </section>

      <section className="section" aria-labelledby="form-heading">
        <div className="container">
          <Reveal className="section-intro">
            <h2 id="form-heading">
              <Split>Send us a message</Split>
            </h2>
            <p>Fill in the form and we will get back to you by email.</p>
          </Reveal>
          <Reveal delay={0.1}>
            <FitRequest />
          </Reveal>
        </div>
      </section>

      <JsonLd data={breadcrumbSchema(crumbs)} />
    </>
  );
}
