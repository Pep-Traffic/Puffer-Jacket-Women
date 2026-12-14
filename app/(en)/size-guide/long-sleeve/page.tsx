import Split from "@/components/Split";
import type { Metadata } from "next";
import { pageMetadata } from "@/lib/metadata";
import { breadcrumbSchema } from "@/lib/seo";
import Breadcrumbs from "@/components/Breadcrumbs";
import JsonLd from "@/components/JsonLd";
import Link from "next/link";
import { Reveal } from "@/components/Motion";

export const metadata: Metadata = pageMetadata({
  title: "Long sleeve puffer jacket size guide for women",
  description:
    "Size chart for women's long sleeve puffer jackets, with bust, waist and hip measurements in inches and fit notes for each length.",
  path: "/size-guide/long-sleeve",
});

const crumbs = [
  { name: "Home", path: "/" },
  { name: "Size guide", path: "/size-guide" },
  { name: "Long sleeve puffer jacket size guide", path: "/size-guide/long-sleeve" },
];

const chart = [
  { size: "XS (2-4)", bust: "33-34", waist: "–", hip: "–", sleeve: "29 5/8-30" },
  { size: "S (6)", bust: "35", waist: "28 1/2", hip: "38 1/2", sleeve: "30 3/8" },
  { size: "M (8)", bust: "36", waist: "29 1/2", hip: "39 1/2", sleeve: "30 3/4" },
  { size: "L (10)", bust: "37", waist: "31", hip: "41", sleeve: "31 1/8" },
  { size: "XL (12)", bust: "38 1/2", waist: "32 1/2", hip: "42 1/2", sleeve: "31 1/2" },
];

export default function LongSleeveSizeGuidePage() {
  return (
    <>
      <div className="container crumb-row">
        <Breadcrumbs items={crumbs} />
      </div>

      <section className="container intro" aria-labelledby="long-size-heading">
        <Reveal>
          <h1 id="long-size-heading"><Split>Long sleeve puffer jacket size guide</Split></h1>
          <p className="hero__lede">
            Compare your bust, waist and hips with the chart below. Long sleeve jackets are cut to sit at or below the
            hip, so measure over the knit or shirt you plan to wear underneath.
          </p>
        </Reveal>
      </section>

      <section className="section" aria-labelledby="long-chart-heading">
        <div className="container">
          <Reveal className="section-intro">
            <h2 id="long-chart-heading"><Split>Long sleeve size chart</Split></h2>
            <p>Body measurements in inches, from L.L.Bean's women's regular size chart. Sleeve is measured from the centre back neck, over the shoulder, to the wrist.</p>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="table-wrap">
              <table className="data-table">
                <thead>
                  <tr>
                    <th scope="col">Size</th>
                    <th scope="col">Bust (in)</th>
                    <th scope="col">Waist (in)</th>
                    <th scope="col">Hips (in)</th>
                    <th scope="col">Sleeve (in)</th>
                  </tr>
                </thead>
                <tbody>
                  {chart.map((row) => (
                    <tr key={row.size}>
                      <th scope="row">{row.size}</th>
                      <td>{row.bust}</td>
                      <td>{row.waist}</td>
                      <td>{row.hip}</td>
                      <td>{row.sleeve}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section section--tint" aria-labelledby="long-fit-heading">
        <div className="container two-col">
          <Reveal>
            <h2 id="long-fit-heading"><Split>Fit notes</Split></h2>
            <ul className="checks">
              <li><span>Length sits at the hip or just below it.</span></li>
              <li><span>Coat length from the centre back is 33 to 36 inches.</span></li>
              <li><span>If you prefer a slimmer fit or are between sizes, choose the size down.</span></li>
            </ul>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="prose prose--small">
              Choose the size that fits your largest measurement, so the jacket still closes over a knit. For how to
              take each measurement, see the <Link href="/size-guide">puffer jacket size guide</Link>.
            </p>
          </Reveal>
        </div>
      </section>

      <JsonLd data={breadcrumbSchema(crumbs)} />
    </>
  );
}
