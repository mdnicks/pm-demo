// Receives every form on the site. In the platform, this saves to the leads manager
// and forwards to the client's CRM (LeadSimple, HubSpot, GoHighLevel, Zapier...).
// For the demo: set LEAD_WEBHOOK_URL in Netlify (e.g. a Zapier or webhook.site URL) to see leads arrive.
export async function POST(req) {
  let lead;
  try {
    lead = await req.json();
  } catch {
    return Response.json({ ok: false, error: "Bad request" }, { status: 400 });
  }
  if (!lead?.email && !lead?.phone) {
    return Response.json({ ok: false, error: "Email or phone required" }, { status: 400 });
  }
  const record = { ...lead, receivedAt: new Date().toISOString() };
  console.log("[lead]", JSON.stringify(record));

  const hook = process.env.LEAD_WEBHOOK_URL;
  if (hook) {
    try {
      await fetch(hook, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(record) });
    } catch (err) {
      console.error("[lead] webhook failed:", err.message);
    }
  }
  return Response.json({ ok: true });
}
