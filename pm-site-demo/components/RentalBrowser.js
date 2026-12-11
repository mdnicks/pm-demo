"use client";
import { useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import ListingCard from "./ListingCard";

export default function RentalBrowser({ listings }) {
  const params = useSearchParams();
  const [city, setCity] = useState(params.get("city") || "Any");
  const [beds, setBeds] = useState(params.get("beds") || "Any");
  const [maxRent, setMaxRent] = useState(params.get("max") || "Any");
  const [pets, setPets] = useState("Any");
  const [sort, setSort] = useState("Newest");

  const cities = useMemo(() => [...new Set(listings.map((l) => l.city).filter(Boolean))].sort(), [listings]);

  const shown = useMemo(() => {
    let out = listings.filter((l) => {
      if (city !== "Any" && l.city !== city) return false;
      if (beds !== "Any" && (l.beds ?? 0) < Number(beds)) return false;
      if (maxRent !== "Any" && l.rent && l.rent > Number(maxRent)) return false;
      if (pets === "Dogs OK" && !/dog/i.test(l.pets)) return false;
      if (pets === "Cats OK" && !/cat/i.test(l.pets)) return false;
      return true;
    });
    if (sort === "Lowest rent") out = [...out].sort((a, b) => (a.rent || 0) - (b.rent || 0));
    if (sort === "Highest rent") out = [...out].sort((a, b) => (b.rent || 0) - (a.rent || 0));
    if (sort === "Available soonest") out = [...out].sort((a, b) => Number(b.availableNow) - Number(a.availableNow));
    return out;
  }, [listings, city, beds, maxRent, pets, sort]);

  const Sel = ({ label, value, set, options }) => (
    <label className="field">{label}
      <select value={value} onChange={(e) => set(e.target.value)}>
        {options.map((o) => <option key={o.v ?? o} value={o.v ?? o}>{o.l ?? o}</option>)}
      </select>
    </label>
  );

  return (
    <>
      <div className="filters" role="search">
        <Sel label="City" value={city} set={setCity} options={[{ v: "Any", l: "Any city" }, ...cities]} />
        <Sel label="Bedrooms" value={beds} set={setBeds} options={[{ v: "Any", l: "Any" }, { v: "1", l: "1+" }, { v: "2", l: "2+" }, { v: "3", l: "3+" }, { v: "4", l: "4+" }]} />
        <Sel label="Max rent" value={maxRent} set={setMaxRent} options={[{ v: "Any", l: "No max" }, ...[1200, 1500, 1800, 2000, 2500].map((n) => ({ v: String(n), l: `$${n.toLocaleString()}` }))]} />
        <Sel label="Pets" value={pets} set={setPets} options={["Any", "Dogs OK", "Cats OK"]} />
        <Sel label="Sort" value={sort} set={setSort} options={["Newest", "Lowest rent", "Highest rent", "Available soonest"]} />
      </div>
      <div className="results-head">
        <b>{shown.length} {shown.length === 1 ? "home" : "homes"} available</b>
      </div>
      {shown.length ? (
        <div className="grid-3">{shown.map((l) => <ListingCard key={l.id} l={l} />)}</div>
      ) : (
        <div className="empty">No homes match those filters right now. Try widening your search, or <a className="link-arrow" href="/contact">tell us what you need</a> and we’ll let you know when something opens up.</div>
      )}
    </>
  );
}
