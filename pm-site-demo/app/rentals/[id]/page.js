import Link from "next/link";
import { notFound } from "next/navigation";
import Gallery from "../../../components/Gallery";
import LeadForm from "../../../components/LeadForm";
import { contactFields } from "../../../lib/forms";
import { getListing, getListings } from "../../../lib/appfolio";
import { site } from "../../../lib/site";

export const revalidate = 900;
export const dynamicParams = true;

export async function generateStaticParams() {
  const { listings } = await getListings();
  return listings.map((l) => ({ id: l.id }));
}

export async function generateMetadata({ params }) {
  const { id } = await params;
  const l = await getListing(id);
  if (!l) return { title: "Listing not found" };
  return {
    title: `${l.title} – ${l.rentText}/mo in ${l.city}`,
    description: `${l.beds ?? ""} bed, ${l.baths ?? ""} bath rental in ${l.city}, UT. ${l.available}.`,
    openGraph: { images: l.photos?.[0] ? [l.photos[0]] : [] },
  };
}

// AppFolio descriptions use "-" lines for bullets. Turn runs of those into real lists.
function Description({ paragraphs }) {
  const blocks = [];
  for (const p of paragraphs) {
    if (/^[-•*]\s*/.test(p)) {
      const item = p.replace(/^[-•*]\s*/, "");
      const last = blocks[blocks.length - 1];
      if (last?.type === "ul") last.items.push(item);
      else blocks.push({ type: "ul", items: [item] });
    } else blocks.push({ type: "p", text: p });
  }
  return (
    <div className="prose">
      {blocks.map((b, i) =>
        b.type === "ul" ? <ul key={i}>{b.items.map((t, j) => <li key={j}>{t}</li>)}</ul> : <p key={i}>{b.text}</p>
      )}
    </div>
  );
}

export default async function ListingPage({ params }) {
  const { id } = await params;
  const l = await getListing(id);
  if (!l) notFound();

  const termVal = (re) => l.terms.find((t) => re.test(t))?.split(":").slice(1).join(":").trim();
  const deposit = termVal(/deposit/i);
  const appFee = termVal(/application fee/i);
  const mapUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(l.address)}`;
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "SingleFamilyResidence",
    name: l.title,
    address: l.address,
    numberOfRooms: l.beds ?? undefined,
    floorSize: l.sqft ? { "@type": "QuantitativeValue", value: l.sqft.replace(/,/g, ""), unitCode: "FTK" } : undefined,
    image: l.photos?.slice(0, 5),
  };

  return (
    <div className="wrap">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <div className="crumbs" style={{ paddingTop: 24, marginBottom: 16 }}>
        <Link href="/">Home</Link> / <Link href="/rentals">Available rentals</Link> / {l.city}
      </div>
      <Gallery photos={l.photos} title={l.title} />
      <div className="detail">
        <div>
          <span className={`pill ${l.availableNow ? "" : "later"}`}>{l.available}</span>
          <h1>{l.title}</h1>
          <div className="muted" style={{ fontSize: 16 }}>
            {l.address} · <a href={mapUrl} target="_blank" rel="noopener" className="link-arrow">View on map</a>
          </div>
          <div className="factbox">
            <div><span>Rent</span><strong>{l.rentText}/mo</strong></div>
            <div><span>Bed / Bath</span><strong>{l.beds ?? "–"} bd / {l.baths ?? "–"} ba</strong></div>
            <div><span>Square feet</span><strong>{l.sqft || "–"}</strong></div>
            <div><span>Deposit</span><strong>{deposit || "Ask us"}</strong></div>
          </div>

          {l.paragraphs?.length > 0 && (<><h2>About this home</h2><Description paragraphs={l.paragraphs} /></>)}

          <h2>Rental terms</h2>
          <ul className="list-2">
            {l.terms.map((t) => <li key={t}>{t}</li>)}
            <li>Pets: {l.petList?.length ? l.petList.join(", ") : l.pets}</li>
            {l.utilities?.length > 0 && <li>Utilities included: {l.utilities.join(", ")}</li>}
          </ul>
        </div>

        <aside className="side">
          <div className="panel">
            <div className="price">{l.rentText}<small>/mo</small></div>
            <div className="muted" style={{ fontSize: 14, marginBottom: 18 }}>
              {l.beds ?? "–"} bd · {l.baths ?? "–"} ba{l.sqft ? ` · ${l.sqft} sqft` : ""}
            </div>
            {l.applyUrl && <a href={l.applyUrl} target="_blank" rel="noopener" className="btn btn-navy btn-block">Apply now</a>}
            <div className="form-note" style={{ textAlign: "center", marginTop: 8 }}>
              Opens the secure AppFolio application{appFee ? ` · ${appFee} fee` : ""}
            </div>
            <div style={{ borderTop: "1px solid #eef2f6", marginTop: 20, paddingTop: 20 }}>
              <b style={{ fontSize: 17, display: "block", marginBottom: 12 }}>Schedule a tour</b>
              <LeadForm
                type="tour"
                submitLabel="Request a showing"
                context={{ listingId: l.id, listingTitle: l.title, listingAddress: l.address }}
                fields={[{ name: "preferredTime", label: "Preferred day & time", placeholder: "e.g. Saturday morning" }, ...contactFields]}
              />
            </div>
          </div>
          <div className="panel" style={{ background: "var(--bg-soft)", boxShadow: "none", padding: 20, fontSize: 14 }}>
            <b>Questions?</b> Call or text {site.phone}. Leasing office hours: {site.hours}.
          </div>
        </aside>
      </div>
    </div>
  );
}
