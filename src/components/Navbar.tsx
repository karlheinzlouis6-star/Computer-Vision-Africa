"use client";

import { useState } from "react";
import Image from "next/image";
import { Menu, X, ArrowUpRight } from "lucide-react";

const navLinks = [
  { label: "Mission", href: "#mission" },
  { label: "Impact", href: "#impact" },
  { label: "Roadmap", href: "#plans" },
  { label: "Events", href: "#announcements" },
  { label: "Partners", href: "#partners" },
  { label: "Get Involved", href: "#get-involved" },
];

export function Navbar() {
  const [open, setOpen] = useState(false);
  return (
    <header
      className="mast"
      onKeyDown={(e) => {
        if (e.key === "Escape") {
          setOpen(false);
          document.getElementById("toggle")?.focus();
        }
      }}
    >
      <a className="sr-only focus:not-sr-only" href="#main">
        Skip to content
      </a>
      <div className="wrap bar">
        <a className="brand" href="#" onClick={() => setOpen(false)}>
          <span>
            <Image src="/logo.png" alt="" width={144} height={144} />
          </span>
          Computer Vision
          <br />
          Africa
        </a>
        <nav aria-label="Main" id="navigation" className={open ? "open" : ""}>
          {navLinks.map((link) => (
            <a key={link.href} href={link.href} onClick={() => setOpen(false)}>
              {link.label}
            </a>
          ))}
        </nav>
        <a className="action" href="/bootcamp">
          Bootcamp <ArrowUpRight size={17} />
        </a>
        <button
          id="toggle"
          aria-label="Toggle navigation"
          aria-controls="navigation"
          aria-expanded={open}
          onClick={() => setOpen(!open)}
        >
          {open ? <X /> : <Menu />}
        </button>
      </div>
    </header>
  );
}
