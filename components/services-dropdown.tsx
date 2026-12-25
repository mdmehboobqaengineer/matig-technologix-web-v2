"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { services } from "@/lib/site";

export function ServicesDropdown({items}:{items?:{slug:string;title:string;pillar:string}[]}) {
  const servicesList = items && items.length ? items : services;
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const pathname = usePathname();

  const clearCloseTimer = () => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    closeTimer.current = null;
  };
  const close = () => {
    clearCloseTimer();
    setOpen(false);
  };
  const openNow = () => {
    clearCloseTimer();
    setOpen(true);
  };
  const closeSoon = () => {
    clearCloseTimer();
    closeTimer.current = setTimeout(() => setOpen(false), 180);
  };
  const canHover = () =>
    typeof window !== "undefined" &&
    window.matchMedia("(hover: hover) and (pointer: fine)").matches;

  useEffect(() => {
    close();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pathname]);

  useEffect(() => {
    const onPointerDown = (event: PointerEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) close();
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        close();
        buttonRef.current?.focus();
      }
    };
    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
      clearCloseTimer();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div
      ref={rootRef}
      className={`dropdown${open ? " is-open" : ""}`}
      onMouseEnter={() => canHover() && openNow()}
      onMouseLeave={() => canHover() && closeSoon()}
      onFocus={openNow}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node)) close();
      }}
    >
      <button
        ref={buttonRef}
        type="button"
        className="dropdown-button"
        aria-haspopup="menu"
        aria-expanded={open}
        aria-controls="services-menu"
        onClick={() => (open ? close() : openNow())}
      >
        Services{" "}
        <span className="dropdown-chevron" aria-hidden="true">
          ▾
        </span>
      </button>
      <div
        id="services-menu"
        className="dropdown-menu"
        role="menu"
        aria-label="Services"
        aria-hidden={!open}
      >
        <Link
          href="/services"
          role="menuitem"
          tabIndex={open ? 0 : -1}
          onClick={close}
        >
          <strong>All Services</strong>
          <small>Support · Grow · Build</small>
        </Link>
        {servicesList.map((s) => (
          <Link
            key={s.slug}
            href={`/services/${s.slug}`}
            role="menuitem"
            tabIndex={open ? 0 : -1}
            onClick={close}
          >
            <strong>{s.title}</strong>
            <small>{s.pillar}</small>
          </Link>
        ))}
      </div>
    </div>
  );
}
