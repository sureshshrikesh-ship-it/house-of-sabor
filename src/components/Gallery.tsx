"use client";
/* eslint-disable @next/next/no-img-element -- static export, images are pre-sized in /public */

import { useCallback, useEffect, useRef, useState } from "react";
import { gallery, galleryGroups, type Photo, type PhotoGroup } from "@/content/site";

function Caption({ photo }: { photo: Photo }) {
  return (
    <>
      <span className="pcap__name">
        {photo.name}
        {photo.price ? <span className="pcap__price"> ₹{photo.price}</span> : null}
      </span>
      <span className="pcap__note">{photo.note}</span>
    </>
  );
}

function Arrow({ dir }: { dir: "left" | "right" }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={dir === "left" ? "M15 18l-6-6 6-6" : "M9 6l6 6-6 6"} />
    </svg>
  );
}

/** Sorted photo grid with a full-screen viewer. */
export function Gallery() {
  const [group, setGroup] = useState<PhotoGroup | "all">("all");
  const [open, setOpen] = useState<number | null>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const openerRef = useRef<HTMLElement | null>(null);
  const touchX = useRef<number | null>(null);

  const shown = group === "all" ? gallery : gallery.filter((p) => p.group === group);

  const step = useCallback(
    (d: number) => setOpen((i) => (i === null ? i : (i + d + shown.length) % shown.length)),
    [shown.length],
  );

  const close = useCallback(() => {
    setOpen(null);
    openerRef.current?.focus();
  }, []);

  useEffect(() => {
    if (open === null) return;
    closeRef.current?.focus();
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      else if (e.key === "ArrowRight") step(1);
      else if (e.key === "ArrowLeft") step(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [open, close, step]);

  const current = open === null ? null : shown[open];

  return (
    <>
      <div className="chips" role="group" aria-label="Show photos of">
        {galleryGroups.map((g) => (
          <button
            key={g.id}
            type="button"
            className="chip"
            aria-pressed={group === g.id}
            onClick={() => setGroup(g.id)}
          >
            {g.label}
          </button>
        ))}
      </div>

      <ul className="pgrid">
        {shown.map((p, i) => (
          <li key={p.src} data-group={p.group}>
            <button
              type="button"
              className="ptile"
              aria-label={`Open photo: ${p.name}`}
              onClick={(e) => {
                openerRef.current = e.currentTarget;
                setOpen(i);
              }}
            >
              <img src={p.src} alt="" width={p.width} height={p.height} loading="lazy" decoding="async" />
              <span className="pcap">
                <Caption photo={p} />
              </span>
            </button>
          </li>
        ))}
      </ul>

      {current ? (
        <div
          className="viewer"
          role="dialog"
          aria-modal="true"
          aria-label="Photo viewer"
          onClick={(e) => e.target === e.currentTarget && close()}
          onTouchStart={(e) => (touchX.current = e.touches[0].clientX)}
          onTouchEnd={(e) => {
            if (touchX.current === null) return;
            const dx = e.changedTouches[0].clientX - touchX.current;
            if (Math.abs(dx) > 40) step(dx < 0 ? 1 : -1);
            touchX.current = null;
          }}
        >
          <button ref={closeRef} type="button" className="roundbtn viewer__close" aria-label="Close photo viewer" onClick={close}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" aria-hidden="true">
              <path d="M6 6l12 12M18 6L6 18" />
            </svg>
          </button>
          <button type="button" className="roundbtn viewer__prev" aria-label="Previous photo" onClick={() => step(-1)}>
            <Arrow dir="left" />
          </button>
          <figure className="viewer__fig">
            <img src={current.src} alt={`${current.name}: ${current.note}`} width={current.width} height={current.height} />
            <figcaption className="pcap pcap--viewer">
              <Caption photo={current} />
              <span className="viewer__count">
                {open! + 1} of {shown.length}
              </span>
            </figcaption>
          </figure>
          <button type="button" className="roundbtn viewer__next" aria-label="Next photo" onClick={() => step(1)}>
            <Arrow dir="right" />
          </button>
        </div>
      ) : null}
    </>
  );
}
