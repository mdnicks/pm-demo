// Everything a client would change lives here. In the real platform this comes from the backend.
export const site = {
  name: "Juniper Property Management",
  shortName: "Juniper",
  tagline: "Property Management",
  phone: "(801) 555-0190",
  email: "hello@example.com",
  officeAddress: "[Office address], Provo, UT",
  hours: "Mon–Fri, 9am–5pm",
  managementFee: "[X]% of monthly rent",
  leasingFee: "[Leasing fee]",
  // The client's AppFolio account. Set APPFOLIO_URL in Netlify to point the demo at a different company.
  appfolioUrl: (process.env.APPFOLIO_URL || "https://advantage.appfolio.com").replace(/\/$/, ""),
  showDemoBanner: true,
  cities: [
    { slug: "provo", name: "Provo" },
    { slug: "orem", name: "Orem" },
    { slug: "spanish-fork", name: "Spanish Fork" },
    { slug: "springville", name: "Springville" },
    { slug: "lehi", name: "Lehi" },
    { slug: "american-fork", name: "American Fork" },
  ],
};

export const portalLinks = () => ({
  residentLogin: `${site.appfolioUrl}/connect`,
  ownerLogin: `${site.appfolioUrl}/oportal`,
  allListings: `${site.appfolioUrl}/listings`,
});
