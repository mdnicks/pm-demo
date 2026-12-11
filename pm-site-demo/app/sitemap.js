import { getListings } from "../lib/appfolio";
import { site } from "../lib/site";

export const revalidate = 900;

export default async function sitemap() {
  const base = process.env.URL || "https://example.com";
  const { listings } = await getListings();
  const pages = ["", "/rentals", "/owners", "/residents", "/contact"].map((p) => ({ url: `${base}${p}` }));
  const cities = site.cities.map((c) => ({ url: `${base}/property-management/${c.slug}` }));
  const rentals = listings.map((l) => ({ url: `${base}/rentals/${l.id}` }));
  return [...pages, ...cities, ...rentals];
}
