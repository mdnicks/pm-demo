import Link from "next/link";
import ListingCard from "../components/ListingCard";
import LeadForm from "../components/LeadForm";
import { contactFields } from "../lib/forms";
import { getListings, getListing, REFRESH_SECONDS } from "../lib/appfolio";
import { site } from "../lib/site";

export const revalidate = 900;

export default async function Home() {
  const { listings, live } = await getListings();
  const featured = [...listings].sort((a, b) => Number(b.availableNow) - Number(a.availableNow)).slice(0, 6);
  const heroListing = featured.find((l) => l.photo) || listings[0];
  const heroDetail = heroListing ? await getListing(heroListing.id) : null;
  const heroPhoto = heroDetail?.photos?.[0] || heroListing?.photo;
  const cities = [...new Set(listings.map((l) => l.city).filter(Boolean))];

  return (
    <>
      <section className="hero">
        <div className="wrap">
          <div>
            <div className="eyebrow">Utah County property management</div>
            <h1>Great homes for renters. Less work for owners.</h1>
            <p className="lead">We lease, manage and maintain single-family homes, townhomes and condos across Provo, Orem, Spanish Fork and the rest of Utah County.</p>
            <div className="hero-actions">
              <Link href="/rentals" className="btn btn-navy">Browse available rentals</Link>
              <Link href="/owners#analysis" className="btn btn-outline">What could my home rent for?</Link>
            </div>
          </div>
          <div className="hero-media">
            {heroPhoto ? <img src={heroPhoto} alt="A home we manage" /> : <div style={{ aspectRatio: "5/4", background: "#d5dee8", borderRadius: 20 }} />}
            <div className="hero-chip">
              <span className={`dot ${live ? "" : "off"}`} />
              <div>
                <div style={{ fontWeight: 700 }}>{listings.length} homes available now</div>
                <div className="muted" style={{ fontSize: 13 }}>{live ? `Synced from AppFolio every ${REFRESH_SECONDS / 60} min` : "Showing saved listings"}</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="wrap searchbar">
        <form action="/rentals" method="get" role="search" aria-label="Search rentals">
          <label className="field">City
            <select name="city"><option value="Any">Any city</option>{cities.map((c) => <option key={c}>{c}</option>)}</select>
          </label>
          <label className="field">Bedrooms
            <select name="beds"><option value="Any">Any</option><option value="1">1+</option><option value="2">2+</option><option value="3">3+</option></select>
          </label>
          <label className="field">Max rent
            <select name="max"><option value="Any">No max</option><option value="1500">$1,500</option><option value="2000">$2,000</option><option value="2500">$2,500</option></select>
          </label>
          <button className="btn btn-green" type="submit">Search rentals</button>
        </form>
      </div>

      <section className="section">
        <div className="wrap">
          <div className="section-head">
            <div>
              <h2>Available now</h2>
              <p className="muted">Apply online in minutes. Listings update automatically.</p>
            </div>
            <Link href="/rentals" className="link-arrow">View all rentals →</Link>
          </div>
          <div className="grid-3">{featured.map((l) => <ListingCard key={l.id} l={l} />)}</div>
        </div>
      </section>

      <section className="section owners" id="owners">
        <div className="wrap">
          <div>
            <div className="eyebrow" style={{ color: "#7fd1b0" }}>For property owners</div>
            <h2>Your rental, handled start to finish.</h2>
            <p className="lead">From pricing and marketing to screening, rent collection and maintenance, we take care of the details so your investment keeps performing.</p>
            <div className="svc-grid">
              <div className="svc"><b>Marketing &amp; leasing</b><div>Professional photos, listing syndication and fast showings</div></div>
              <div className="svc"><b>Tenant screening</b><div>Credit, income and rental history checks on every applicant</div></div>
              <div className="svc"><b>Rent collection</b><div>Online payments and clear monthly owner statements</div></div>
              <div className="svc"><b>Maintenance</b><div>Requests handled around the clock by vetted local vendors</div></div>
            </div>
            <p style={{ marginTop: 24, color: "#c9d5e3" }}>Management from <b style={{ color: "#fff" }}>{site.managementFee}</b> · <Link href="/owners#pricing" style={{ color: "#7fd1b0", fontWeight: 700 }}>See pricing</Link></p>
          </div>
          <div className="panel" id="analysis">
            <h3>Free rental analysis</h3>
            <p className="muted" style={{ margin: "6px 0 16px", fontSize: 14 }}>Find out what your home could rent for. No obligation.</p>
            <LeadForm
              type="owner"
              submitLabel="Get my rent estimate"
              fields={[{ name: "propertyAddress", label: "Property address", required: true, autoComplete: "street-address" }, ...contactFields]}
            />
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="section-head"><div><h2>Areas we manage</h2><p className="muted">Local guides for owners and renters in each city.</p></div></div>
          <div className="chips">
            {site.cities.map((c) => <Link key={c.slug} className="chip" href={`/property-management/${c.slug}`}>{c.name}</Link>)}
          </div>
        </div>
      </section>

      <section className="section section-soft">
        <div className="wrap">
          <div className="section-head"><div><h2>What owners and residents say</h2><p className="muted">Pulled from Google reviews in the live version.</p></div></div>
          <div className="grid-3">
            {["Owner", "Resident", "Owner"].map((who, i) => (
              <figure className="review" key={i}>
                <div className="stars" aria-label="5 out of 5 stars">★★★★★</div>
                <blockquote>[{who} review from Google]</blockquote>
                <figcaption className="muted" style={{ fontSize: 14 }}><b style={{ color: "var(--ink)" }}>[Name]</b> · {who}</figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
