import Link from "next/link";
import { notFound } from "next/navigation";
import ListingCard from "../../../components/ListingCard";
import LeadForm from "../../../components/LeadForm";
import { contactFields } from "../../../lib/forms";
import { getListings } from "../../../lib/appfolio";
import { site } from "../../../lib/site";

export const revalidate = 900;

export function generateStaticParams() {
  return site.cities.map((c) => ({ city: c.slug }));
}

export async function generateMetadata({ params }) {
  const { city } = await params;
  const c = site.cities.find((x) => x.slug === city);
  return c ? { title: `Property management in ${c.name}, UT`, description: `Full-service rental property management and homes for rent in ${c.name}, Utah.` } : {};
}

export default async function CityPage({ params }) {
  const { city } = await params;
  const c = site.cities.find((x) => x.slug === city);
  if (!c) notFound();
  const { listings } = await getListings();
  const local = listings.filter((l) => l.city.toLowerCase() === c.name.toLowerCase());

  return (
    <>
      <section className="page-head">
        <div className="wrap">
          <div className="crumbs"><Link href="/">Home</Link> / Areas / {c.name}</div>
          <h1>Property management in {c.name}, UT</h1>
          <p className="muted" style={{ maxWidth: 720, fontSize: 17, margin: "12px 0 0" }}>
            [AI-written local intro: neighborhoods, typical rents, renter demand and what owners in {c.name} should know. Generated at launch and reviewed by the client.]
          </p>
        </div>
      </section>
      <section className="section">
        <div className="wrap">
          <div className="section-head"><h2>Homes for rent in {c.name}</h2><Link href={`/rentals?city=${encodeURIComponent(c.name)}`} className="link-arrow">Filter all rentals →</Link></div>
          {local.length ? (
            <div className="grid-3">{local.map((l) => <ListingCard key={l.id} l={l} />)}</div>
          ) : (
            <div className="empty">Nothing open in {c.name} today. <Link href="/rentals" className="link-arrow">See all rentals</Link></div>
          )}
        </div>
      </section>
      <section className="section owners">
        <div className="wrap">
          <div>
            <div className="eyebrow" style={{ color: "#7fd1b0" }}>Own a rental in {c.name}?</div>
            <h2>Get a free rent estimate for your {c.name} property.</h2>
          </div>
          <div className="panel">
            <LeadForm type="owner" submitLabel="Get my rent estimate" context={{ city: c.name }}
              fields={[{ name: "propertyAddress", label: "Property address", required: true }, ...contactFields]} />
          </div>
        </div>
      </section>
    </>
  );
}
