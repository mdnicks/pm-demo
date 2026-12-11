import Link from "next/link";
import { site, portalLinks } from "../lib/site";

export default function Footer() {
  const links = portalLinks();
  return (
    <footer className="footer">
      <div className="wrap">
        <div>
          <b style={{ fontFamily: "var(--display)", fontSize: 18 }}>{site.name}</b>
          <p style={{ margin: "10px 0 0", lineHeight: 1.7 }}>
            {site.officeAddress}<br />{site.phone}<br />{site.hours}
          </p>
        </div>
        <div>
          <b>Renters</b>
          <ul>
            <li><Link href="/rentals">Available rentals</Link></li>
            <li><Link href="/residents#criteria">Rental criteria</Link></li>
            <li><a href={links.residentLogin} target="_blank" rel="noopener">Resident login</a></li>
          </ul>
        </div>
        <div>
          <b>Owners</b>
          <ul>
            <li><Link href="/owners#analysis">Free rental analysis</Link></li>
            <li><Link href="/owners#pricing">Pricing</Link></li>
            <li><a href={links.ownerLogin} target="_blank" rel="noopener">Owner login</a></li>
          </ul>
        </div>
        <div>
          <b>Areas</b>
          <ul>
            {site.cities.slice(0, 4).map((c) => (
              <li key={c.slug}><Link href={`/property-management/${c.slug}`}>{c.name}</Link></li>
            ))}
          </ul>
        </div>
      </div>
      <div className="footer-legal">
        <div className="wrap">
          <span>© {new Date().getFullYear()} {site.name} · Utah broker license [#]</span>
          <span>Equal Housing Opportunity · We do business in accordance with the Fair Housing Act.</span>
        </div>
      </div>
    </footer>
  );
}
