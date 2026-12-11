import Link from "next/link";

export default function NotFound() {
  return (
    <section className="section">
      <div className="wrap" style={{ textAlign: "center", maxWidth: 640 }}>
        <h1 style={{ fontSize: 36, marginBottom: 12 }}>That home isn’t available anymore</h1>
        <p className="muted">It may have just been rented. Here’s everything that’s open right now.</p>
        <Link href="/rentals" className="btn btn-navy" style={{ marginTop: 20 }}>See available rentals</Link>
      </div>
    </section>
  );
}
