import Link from "next/link";
import LeadForm from "../../components/LeadForm";
import { contactFields } from "../../lib/forms";
import { site } from "../../lib/site";

export const metadata = { title: "Property management services for owners", description: "Full-service rental management in Utah County. Get a free rental analysis." };

const faqs = [
  ["How quickly can you lease my home?", "[Typical days on market]. We price from current local comps, list with professional photos and syndicate to the major rental sites the day the home is ready."],
  ["How do you screen tenants?", "Every adult applicant goes through credit, income, rental history and background checks against written criteria that we apply the same way to everyone."],
  ["When do I get paid?", "Rent is collected online and owner draws go out [schedule], with a monthly statement in your owner portal."],
  ["Can I switch from my current manager?", "Yes. We handle the handoff, including leases, deposits and resident communication, so nothing falls through the cracks."],
];

export default function Owners() {
  return (
    <>
      <section className="page-head">
        <div className="wrap">
          <div className="crumbs"><Link href="/">Home</Link> / For owners</div>
          <h1>Property management that keeps your rental performing</h1>
          <p className="muted" style={{ maxWidth: 680, fontSize: 17, margin: "12px 0 0" }}>Local, full-service management for single-family homes, townhomes and condos across Utah County.</p>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="section-head"><h2>How it works</h2></div>
          <div className="steps">
            <div className="step"><b>Free rental analysis</b><p className="muted">We price your home from current local rentals.</p></div>
            <div className="step"><b>Get it ready</b><p className="muted">Walkthrough, punch list and professional photos.</p></div>
            <div className="step"><b>Lease it fast</b><p className="muted">Syndicated listing, showings and full screening.</p></div>
            <div className="step"><b>Hands-off ownership</b><p className="muted">Rent, maintenance and reporting handled monthly.</p></div>
          </div>
        </div>
      </section>

      <section className="section section-soft" id="pricing">
        <div className="wrap">
          <div className="section-head"><div><h2>Simple pricing</h2><p className="muted">Placeholders: the client sets these from their dashboard.</p></div></div>
          <div className="price-table">
            <div className="price-card">
              <h3>Leasing only</h3>
              <div className="amt">{site.leasingFee}</div>
              <ul><li>Pricing &amp; marketing</li><li>Showings</li><li>Screening &amp; lease signing</li></ul>
            </div>
            <div className="price-card featured">
              <div className="eyebrow">Most popular</div>
              <h3>Full management</h3>
              <div className="amt">{site.managementFee}</div>
              <ul><li>Everything in leasing</li><li>Rent collection &amp; owner statements</li><li>24/7 maintenance coordination</li><li>Inspections &amp; renewals</li></ul>
            </div>
            <div className="price-card">
              <h3>Portfolio</h3>
              <div className="amt">Custom</div>
              <ul><li>5+ doors</li><li>Volume pricing</li><li>Dedicated manager</li></ul>
            </div>
          </div>
        </div>
      </section>

      <section className="section owners" id="analysis">
        <div className="wrap">
          <div>
            <div className="eyebrow" style={{ color: "#7fd1b0" }}>Free, no obligation</div>
            <h2>What could your home rent for?</h2>
            <p className="lead">Tell us about the property and we’ll send a rent estimate based on homes like yours that leased nearby, plus what we’d do to get it rented.</p>
          </div>
          <div className="panel">
            <h3>Free rental analysis</h3>
            <div style={{ height: 14 }} />
            <LeadForm
              type="owner"
              submitLabel="Get my rent estimate"
              fields={[
                { name: "propertyAddress", label: "Property address", required: true, autoComplete: "street-address" },
                [
                  { name: "propertyType", label: "Property type", type: "select", options: ["Single-family home", "Townhome", "Condo", "Duplex / multi-unit"] },
                  { name: "bedrooms", label: "Bedrooms", type: "select", options: ["1", "2", "3", "4", "5+"] },
                ],
                { name: "situation", label: "Your situation", type: "select", options: ["Home is vacant now", "Currently self-managing", "Switching managers", "Just exploring"] },
                ...contactFields,
              ]}
            />
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap faq" style={{ maxWidth: 820 }}>
          <h2 style={{ fontSize: 32, marginBottom: 12 }}>Owner questions</h2>
          {faqs.map(([q, a]) => <details key={q}><summary>{q}</summary><p>{a}</p></details>)}
        </div>
      </section>
    </>
  );
}
