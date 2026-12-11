"use client";
import { useState } from "react";

// One form component for every lead type. Leads post to /api/lead, which forwards them to the client's CRM.
export default function LeadForm({ type, fields = [], submitLabel = "Send", context = {} }) {
  const [state, setState] = useState("idle");
  async function onSubmit(e) {
    e.preventDefault();
    setState("sending");
    const data = Object.fromEntries(new FormData(e.currentTarget).entries());
    try {
      const res = await fetch("/api/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ type, ...context, ...data, page: window.location.pathname }),
      });
      setState(res.ok ? "sent" : "error");
    } catch {
      setState("error");
    }
  }
  if (state === "sent") {
    return <div className="form-success" role="status">Thanks! We got your request and will reach out within one business day.</div>;
  }
  return (
    <form className="form-stack" onSubmit={onSubmit}>
      {fields.map((row, i) =>
        Array.isArray(row) ? (
          <div className="form-row" key={i}>{row.map((f) => <Field key={f.name} f={f} />)}</div>
        ) : (
          <Field key={row.name} f={row} />
        )
      )}
      <button type="submit" className="btn btn-green btn-block" disabled={state === "sending"}>
        {state === "sending" ? "Sending…" : submitLabel}
      </button>
      {state === "error" && <div className="form-note" style={{ color: "#b42318" }}>Something went wrong. Please call us instead.</div>}
    </form>
  );
}

function Field({ f }) {
  return (
    <label className="field">
      {f.label}
      {f.type === "select" ? (
        <select name={f.name} required={f.required}>{f.options.map((o) => <option key={o}>{o}</option>)}</select>
      ) : f.type === "textarea" ? (
        <textarea name={f.name} required={f.required} placeholder={f.placeholder} />
      ) : (
        <input name={f.name} type={f.type || "text"} required={f.required} placeholder={f.placeholder} autoComplete={f.autoComplete} />
      )}
    </label>
  );
}

