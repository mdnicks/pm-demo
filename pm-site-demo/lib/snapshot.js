// Saved copy of the test AppFolio listings (Dec 11, 2026). Only shown if the live sync can't reach AppFolio.
const CDN = "https://images.cdn.appfolio.com/advantage/images/";
const AF = "https://advantage.appfolio.com";
const L = (id, title, address, city, rent, beds, baths, sqft, available, availableNow, pets, img) => ({
  id, title, address, city,
  rentText: `$${rent.toLocaleString()}`, rent, beds, baths, sqft,
  available, availableNow, pets, summary: "",
  photo: CDN + img,
  applyUrl: `${AF}/listings/rental_applications/new?listable_uid=${id}&source=Website`,
  appfolioUrl: `${AF}/listings/detail/${id}`,
});

export const snapshotListings = [
  L("3136c313-8dfe-4f1e-b01d-d755de3a943a", "Immaculate Juniper Ridge End Unit Townhome For Rent", "392 W 2210 S, Spanish Fork, UT 84660", "Spanish Fork", 1995, 3, 2.5, "1,763", "Available Dec 15", false, "Ask about pets", "492999e6-a001-4d5d-9b62-732bacced9da/medium.jpeg"),
  L("7ccc7108-7bf4-4e56-93a3-0d9230638eca", "Condo Ready For You!", "1263 West 1520 North, Orem, UT 84057", "Orem", 1525, 3, 2, "1,069", "Available now", true, "Ask about pets", "089242a6-687b-4ed5-8844-6e01a342d4fe/medium.jpg"),
  L("b396224d-fccb-4427-9eea-5868631bf351", "Renovated Pet Friendly Orem Condo", "1268 W 1480 N, Orem, UT 84057", "Orem", 1495, 3, 2, "1,069", "Available now", true, "Cats OK, small dogs OK", "da76d785-e6f0-4d3a-8b6d-b21e46338aa4/medium.jpg"),
  L("518bba4c-791a-4033-84b3-9894b87f2df9", "Provo Apartment", "2116 West 220 North, Provo, UT 84601", "Provo", 1100, 2, 1, "750", "Available now", true, "No pets", "25dcad94-db39-41f8-9dd4-24289d13e786/medium.jpg"),
  L("8c1e5a29-d32d-473f-b6fb-c5994ce6cea3", "Remodeled Westgate Townhome!", "2289 W 540 N, Provo, UT 84601", "Provo", 1350, 2, 1.5, "1,063", "Available now", true, "No pets", "744df354-7d21-4990-a5ef-071ba43c1c69/medium.jpg"),
  L("fa67cf84-e637-4a84-8979-ba5f630f99ef", "Orem 4-Plex Apartment", "364 East 1550 South, Orem, UT 84058", "Orem", 1100, 2, 1, "750", "Available now", true, "Ask about pets", "d72a093b-f75b-4ee9-971b-ae978078adc1/medium.jpg"),
];

export const snapshotDetails = {
  "3136c313-8dfe-4f1e-b01d-d755de3a943a": {
    paragraphs: [
      "Don’t miss the opportunity to live in this beautiful, end unit townhome located in the desirable Juniper Ridge subdivision of Spanish Fork. This spacious 2-story home offers a modern layout, high-end finishes, and an abundance of natural light throughout.",
      "Key Features:",
      "-Gourmet kitchen with quartz countertops, conventional oven, and built-in microwave",
      "-Expansive primary suite with double sinks, a separate soaking tub and shower, and a large walk-in closet",
      "-Stylish LVP flooring and upgraded carpet throughout",
      "-Oversized 2-car garage with side door entry and additional storage space",
      "-Park with playground, pickleball and basketball courts across the street from townhome",
    ],
    photos: [
      "492999e6-a001-4d5d-9b62-732bacced9da", "f4e56331-12cb-4874-b0d2-1c3f65d061e5",
      "da03b000-6c62-4794-a1c9-3b22c63c3aa8", "c519849e-bdf3-4277-9b5f-d2d29add3d7f",
      "1a802eae-00ea-4d0c-8f5b-c2a83516a5e0", "482a404c-ff16-4cbe-8f14-e658ebc6ee1c",
    ].map((p) => `${CDN}${p}/large.jpeg`),
    terms: ["Rent: $1,995", "Application Fee: $30", "Security Deposit: $1,995", "Available 12/15/26"],
  },
  "b396224d-fccb-4427-9eea-5868631bf351": {
    terms: ["Rent: $1,495", "Application Fee: $30", "Security Deposit: $1,495", "Available Now"],
    petList: ["Cats allowed", "Small dogs allowed"],
  },
};
