import Link from "next/link";
import LeadForm from "../../components/LeadForm";
import { contactFields } from "../../lib/forms";
import { site } from "../../lib/site";

export const metadata = { title: "Contact us" };

export default function Contact() {
  return (
    <>
      <section className="page-head">
        <div className="wrap">
          <div className="crumbs"><Link href="/">Home</Link> / Contact</div>
          <h1>Get in touch</h1>
        </div>
      </section>
      <section className="section">
        <div className="wrap two-col">
          <div>
            <h2 style={{ fontSize: 26, marginBottom: 12 }}>Office</h2>
            <p className="muted" style={{ lineHeight: 1.8 }}>{site.officeAddress}<br />{site.phone}<br />{site.email}<br />{site.hours}</p>
          </div>
          <div className="panel">
            <LeadForm
              type="general"
              submitLabel="Send message"
              fields={[
                { name: "topic", label: "I'm a…", type: "select", options: ["Property owner", "Renter looking for a home", "Current resident", "Vendor", "Other"] },
                ...contactFields,
                { name: "message", label: "Message", type: "textarea" },
              ]}
            />
          </div>
        </div>
      </section>
    </>
  );
}
