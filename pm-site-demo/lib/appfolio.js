import * as cheerio from "cheerio";
import { site } from "./site";
import { snapshotListings, snapshotDetails } from "./snapshot";

// How often listings refresh from AppFolio (seconds).
export const REFRESH_SECONDS = 900;

const clean = (s) => (s || "").replace(/\s+/g, " ").trim();
const abs = (href) => (!href ? null : href.startsWith("http") ? href : `${site.appfolioUrl}${href}`);

function parseBedBath(text) {
  const m = clean(text).match(/([\d.]+)\s*bd\s*\/\s*([\d.]+)\s*ba/i);
  if (m) return { beds: Number(m[1]), baths: Number(m[2]) };
  if (/studio/i.test(text || "")) return { beds: 0, baths: null };
  return { beds: null, baths: null };
}

export function formatAvailable(raw) {
  const t = clean(raw).replace(/^available\s*/i, "");
  if (!t || /^now$/i.test(t)) return { label: "Available now", now: true };
  const m = t.match(/(\d{1,2})\/(\d{1,2})\/(\d{2,4})/);
  if (m) {
    const months = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
    return { label: `Available ${months[Number(m[1]) - 1]} ${Number(m[2])}`, now: false };
  }
  return { label: `Available ${t}`, now: false };
}

function cityFromAddress(address) {
  // "392 W 2210 S, Spanish Fork, UT 84660" -> "Spanish Fork"
  const parts = clean(address).split(",").map((p) => p.trim()).filter(Boolean);
  return parts.length >= 3 ? parts[parts.length - 2] : "";
}

function normalizePets(text) {
  const t = clean(text).replace(/^pet policy:\s*/i, "");
  if (!t) return "Ask about pets";
  if (/cats not allowed/i.test(t) && /dogs not allowed/i.test(t)) return "No pets";
  return t
    .replace(/Cats allowed/i, "Cats OK")
    .replace(/Small dogs allowed/i, "small dogs OK")
    .replace(/Dogs allowed/i, "dogs OK")
    .replace(/,\s*(Cats|Dogs) not allowed/i, "");
}

export function parseListingsPage(html) {
  const $ = cheerio.load(html);
  const out = [];
  $(".js-listing-item").each((_, el) => {
    const card = $(el);
    const facts = {};
    card.find(".js-listing-quick-facts .detail-box__item").each((_, item) => {
      const label = clean($(item).find(".detail-box__label").text()).toLowerCase();
      facts[label] = clean($(item).find(".detail-box__value").text());
    });
    const detailHref = card.find("a[href*='/listings/detail/']").first().attr("href") || "";
    const id = (detailHref.match(/detail\/([\w-]+)/) || [])[1];
    if (!id) return;
    const img = card.find("img.js-listing-image, img").first();
    const address = clean(card.find(".js-listing-address").text());
    const rentText = facts["rent"] || clean(card.find(".js-listing-blurb-rent").text());
    const { beds, baths } = parseBedBath(facts["bed / bath"] || card.find(".js-listing-blurb-bed-bath").text());
    const avail = formatAvailable(facts["available"]);
    out.push({
      id,
      title: clean(card.find(".js-listing-title").text()) || address,
      address,
      city: cityFromAddress(address),
      rentText,
      rent: Number((rentText || "").replace(/[^\d.]/g, "")) || null,
      beds,
      baths,
      sqft: facts["square feet"] || null,
      available: avail.label,
      availableNow: avail.now,
      pets: normalizePets(card.find(".js-listing-pet-policy").text()),
      summary: clean(card.find(".js-listing-description").text()).replace(/\s*Rent:\s*\.\.\.$/, "").replace(/\.\.\.$/, "…"),
      photo: img.attr("data-original") || img.attr("src") || null,
      applyUrl: abs(card.find("a.js-listing-apply, a[href*='rental_applications']").first().attr("href")),
      appfolioUrl: abs(detailHref),
    });
  });
  return out;
}

export function parseDetailPage(html) {
  const $ = cheerio.load(html);
  const descEl = $(".listing-detail__description").first();
  const descHtml = descEl.html() || "";
  const paragraphs = descHtml
    .split(/<br\s*\/?>/i)
    .map((chunk) => clean(cheerio.load(chunk).text()))
    .filter(Boolean);
  const photos = [];
  $("a.swipebox").each((_, a) => {
    const href = $(a).attr("href");
    if (href && !photos.includes(href)) photos.push(href);
  });
  const terms = [];
  $(".js-show-rental-terms li").each((_, li) => terms.push(clean($(li).text())));
  const petList = [];
  $(".js-pet-policy-list li").each((_, li) => petList.push(clean($(li).text())));
  const utilities = [];
  $("h3").each((_, h) => {
    if (/utilities included/i.test($(h).text())) {
      $(h).next("ul").find("li").each((_, li) => utilities.push(clean($(li).text())));
    }
  });
  return { paragraphs, photos, terms, petList, utilities };
}

async function fetchHtml(path) {
  const res = await fetch(`${site.appfolioUrl}${path}`, {
    headers: { "User-Agent": "Mozilla/5.0 (compatible; ListingsSync/1.0)" },
    next: { revalidate: REFRESH_SECONDS },
  });
  if (!res.ok) throw new Error(`AppFolio responded ${res.status}`);
  return res.text();
}

// Returns { listings, live } — live=false means AppFolio couldn't be reached and saved copies are shown.
export async function getListings() {
  try {
    const listings = parseListingsPage(await fetchHtml("/listings"));
    if (listings.length) return { listings, live: true };
    throw new Error("No listings found on page");
  } catch (err) {
    console.error("[appfolio] listings sync failed:", err.message);
    return { listings: snapshotListings, live: false };
  }
}

export async function getListing(id) {
  const { listings, live } = await getListings();
  const listing = listings.find((l) => l.id === id);
  if (!listing) return null;
  try {
    if (!live) throw new Error("offline");
    const detail = parseDetailPage(await fetchHtml(`/listings/detail/${id}`));
    return { ...listing, ...detail, live };
  } catch {
    const saved = snapshotDetails[id] || {};
    return {
      ...listing,
      paragraphs: saved.paragraphs || (listing.summary ? [listing.summary] : []),
      photos: saved.photos || (listing.photo ? [listing.photo] : []),
      terms: saved.terms || [`Rent: ${listing.rentText}`, listing.available],
      petList: saved.petList || [],
      utilities: saved.utilities || [],
      live: false,
    };
  }
}
