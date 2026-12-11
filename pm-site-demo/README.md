# Property manager demo site (live AppFolio sync)

Reads the AppFolio listings page every 15 minutes and builds native, branded rental pages.
If AppFolio can't be reached, saved listings in lib/snapshot.js are shown instead.

## Settings (Netlify > Site configuration > Environment variables) — both optional
- APPFOLIO_URL — point at another company, e.g. https://rhino.appfolio.com (default: https://advantage.appfolio.com)
- LEAD_WEBHOOK_URL — every form submission is POSTed here as JSON (try a webhook.site or Zapier URL)

## Where things live
- lib/site.js — company name, phone, fees, cities
- lib/appfolio.js — the AppFolio reader
- app/ — pages: home, /rentals, /rentals/[id], /owners, /residents, /contact, /property-management/[city]
