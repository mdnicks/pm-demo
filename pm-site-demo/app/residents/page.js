import Link from "next/link";
import { portalLinks, site } from "../../lib/site";

export const metadata = { title: "Residents", description: "Pay rent, request maintenance and find rental criteria." };

export default function Residents() {
  const links = portalLinks();
  return (
    <>
      <section className="page-head">
        <div className="wrap">
          <div className="crumbs"><Link href="/">Home</Link> / Residents</div>
          <h1>Resident center</h1>
        </div>
      </section>
      <section className="section">
        <div className="wrap">
          <div className="tiles">
            <a className="tile" href={links.residentLogin} target="_blank" rel="noopener"><h3>Pay rent</h3><p className="muted">Log in to your resident portal to pay online or set up autopay.</p></a>
            <a className="tile" href={links.residentLogin} target="_blank" rel="noopener"><h3>Request maintenance</h3><p className="muted">Submit a request with photos. For emergencies, call {site.phone}.</p></a>
            <Link className="tile" href="/rentals"><h3>Find a rental</h3><p className="muted">See every home we have available right now.</p></Link>
          </div>
        </div>
      </section>
      <section className="section section-soft" id="criteria">
        <div className="wrap" style={{ maxWidth: 860 }}>
          <h2 style={{ fontSize: 32, marginBottom: 16 }}>Rental criteria</h2>
          <ul className="list-2" style={{ gridTemplateColumns: "1fr" }}>
            <li>Every adult 18+ submits an application. Application fee shown on each listing.</li>
            <li>Gross household income of [X]× the monthly rent.</li>
            <li>Verifiable rental history and a credit and background check.</li>
            <li>Pet policy varies by home and is listed on each rental. Assistance animals are not pets.</li>
            <li>We apply the same written criteria to every applicant in line with the Fair Housing Act.</li>
          </ul>
        </div>
      </section>
    </>
  );
}
