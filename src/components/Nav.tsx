"use client";

import { useEffect, useState } from "react";
import { site } from "@/content/site";

const links = [
  { href: "#menu", label: "Menu" },
  { href: "#story", label: "Our story" },
  { href: "#gallery", label: "Gallery" },
  { href: "#find-us", label: "Find us" },
];

export function Nav() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className="nav">
      <div className="nav__inner">
        <a href="#top" className="nav__logo" aria-label="House of Sabor, home">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/brand/logo-on-dark.svg" alt="" width={56} height={70} />
        </a>

        <nav aria-label="Main" className={`nav__links${open ? " is-open" : ""}`} id="main-nav">
          <ul>
            {links.map((l) => (
              <li key={l.href}>
                <a href={l.href} onClick={() => setOpen(false)}>
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
          <a className="btn btn--red nav__order-mobile" href={site.ordering.primary.href}>
            Order now
          </a>
        </nav>

        <a className="btn btn--red nav__order" href={site.ordering.primary.href}>
          Order now
        </a>

        <button
          type="button"
          className="nav__toggle"
          aria-expanded={open}
          aria-controls="main-nav"
          onClick={() => setOpen((v) => !v)}
        >
          <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
          <span className="nav__bars" aria-hidden="true" />
        </button>
      </div>
    </header>
  );
}
