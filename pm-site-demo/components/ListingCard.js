import Link from "next/link";

const fmtBaths = (b) => (b == null ? "–" : String(b));

export default function ListingCard({ l }) {
  const href = `/rentals/${l.id}`;
  return (
    <article className="card">
      <Link href={href} className="card-media">
        {l.photo ? (
          <img src={l.photo} alt={l.title} loading="lazy" />
        ) : (
          <div style={{ aspectRatio: "4/3", background: "#dde5ee" }} />
        )}
        <span className={`badge ${l.availableNow ? "now" : ""}`}>{l.available}</span>
      </Link>
      <div className="card-body">
        <div className="price">{l.rentText}<small>/mo</small></div>
        <Link href={href} className="card-title">{l.title}</Link>
        <div className="muted" style={{ fontSize: 14 }}>{l.address}</div>
        <div className="facts">
          {l.beds != null && <span><b>{l.beds === 0 ? "Studio" : l.beds}</b>{l.beds === 0 ? "" : " bd"}</span>}
          <span><b>{fmtBaths(l.baths)}</b> ba</span>
          {l.sqft && <span><b>{l.sqft}</b> sqft</span>}
          <span>{l.pets}</span>
        </div>
        <div className="card-actions">
          <Link href={href} className="btn btn-outline btn-sm">Details</Link>
          {l.applyUrl && <a href={l.applyUrl} target="_blank" rel="noopener" className="btn btn-navy btn-sm">Apply now</a>}
        </div>
      </div>
    </article>
  );
}
