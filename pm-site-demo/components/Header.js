"use client";
import Link from "next/link";
import { useState } from "react";
import { site, portalLinks } from "../lib/site";

export function Logo() {
  return (
    <Link href="/" className="logo" aria-label={`${site.name} home`}>
      <svg aria-hidden="true" width="34" height="34" viewBox="0 0 34 34" fill="none">
        <path d="M17 3 L4 15 V31 H30 V15 Z" stroke="#2F8F6B" strokeWidth="2.5" strokeLinejoin="round" />
        <path d="M17 10 L12 18 H15 L11 25 H23 L19 18 H22 Z" fill="#13294B" />
      </svg>
      <span className="logo-name">
        {site.shortName}
        <span className="logo-sub">{site.tagline.toUpperCase()}</span>
      </span>
    </Link>
  );
}

export default function Header() {
  const [open, setOpen] = useState(false);
  const links = portalLinks();
  return (
    <>
      {site.showDemoBanner && (
        <div className="demo-banner">
          Demo site: rentals are synced live from a test AppFolio account. The company name and contact details are placeholders.
        </div>
      )}
      <div className="topbar">
        <div className="wrap">
          <span>Serving Utah County · {site.phone}</span>
          <span>
            <a href={links.residentLogin} target="_blank" rel="noopener">Resident login</a>
            <a href={links.ownerLogin} target="_blank" rel="noopener">Owner login</a>
          </span>
        </div>
      </div>
      <header className="header">
        <div className="wrap">
          <Logo />
          <button className="menu-toggle" onClick={() => setOpen(!open)} aria-expanded={open}>
            {open ? "Close" : "Menu"}
          </button>
          <nav className={`nav ${open ? "open" : ""}`} aria-label="Main" onClick={() => setOpen(false)}>
            <Link href="/rentals">Find a rental</Link>
            <Link href="/owners">For owners</Link>
            <Link href="/residents">Residents</Link>
            <Link href="/contact">Contact</Link>
            <Link href="/owners#analysis" className="btn btn-green btn-sm">Free rental analysis</Link>
          </nav>
        </div>
      </header>
    </>
  );
}
