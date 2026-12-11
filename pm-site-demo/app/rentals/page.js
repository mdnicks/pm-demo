import { Suspense } from "react";
import Link from "next/link";
import RentalBrowser from "../../components/RentalBrowser";
import { getListings, REFRESH_SECONDS } from "../../lib/appfolio";

export const revalidate = 900;
export const metadata = { title: "Homes for rent in Utah County", description: "Browse available rental homes, townhomes and condos. Apply online." };

export default async function Rentals() {
  const { listings, live } = await getListings();
  return (
    <>
      <section className="page-head">
        <div className="wrap">
          <div className="crumbs"><Link href="/">Home</Link> / Available rentals</div>
          <h1>Homes for rent in Utah County</h1>
          <div className="sync-note" style={{ marginTop: 10 }}>
            <span className={`dot ${live ? "" : "off"}`} />
            {live ? `Live from AppFolio · refreshes every ${REFRESH_SECONDS / 60} minutes` : "AppFolio is unreachable right now, so these are saved listings"}
          </div>
        </div>
      </section>
      <section className="wrap" style={{ padding: "28px 24px 72px" }}>
        <Suspense fallback={null}>
          <RentalBrowser listings={listings} />
        </Suspense>
      </section>
    </>
  );
}
