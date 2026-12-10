"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import type { Dict } from "@/content";
import { href, ROUTES, SITE, waLink, type Lang, type Route } from "@/content/site";
import { IconGlobe, IconWhatsApp } from "./Icons";

function routeFromPath(pathname: string): Route {
  const clean = pathname.replace(/^\/es(\/|$)/, "/").replace(/^\/|\/$/g, "");
  return (ROUTES as readonly string[]).includes(clean) ? (clean as Route) : "";
}

export default function Header({ lang, t, c }: { lang: Lang; t: Dict["nav"]; c: Dict["common"] }) {
  const pathname = usePathname();
  const route = routeFromPath(pathname);
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  // En teléfono la barra se esconde al bajar y vuelve al subir (el CSS solo lo aplica en móvil).
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    let last = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 60);
      if (Math.abs(y - last) > 10) {
        setHidden(y > last && y > 320);
        last = y;
      }
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // El menú móvil bloquea el scroll y se cierra con Escape.
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open]);

  // Tres a la izquierda y dos + idioma + reservar a la derecha: así el logo queda centrado.
  const left: Route[] = ["experience", "tequilas", "story"];
  const right: Route[] = ["cocktails", "visit"];

  const item = (r: Route) => (
    <Link key={r} href={href(lang, r)} className="nav__link" aria-current={route === r ? "page" : undefined} onClick={() => setOpen(false)}>
      {t[r as Exclude<Route, "">]}
    </Link>
  );

  const langSwitch = (
    <span className="nav__lang" role="group" aria-label={t.language}>
      <IconGlobe className="nav__globe" />
      {/* Cambio de idioma con <a>: cada idioma tiene su propio layout raíz. */}
      {lang === "en" ? <span aria-current="true">EN</span> : <a href={href("en", route)} hrefLang="en" lang="en">EN</a>}
      <span aria-hidden="true">/</span>
      {lang === "es" ? <span aria-current="true">ES</span> : <a href={href("es", route)} hrefLang="es" lang="es">ES</a>}
    </span>
  );

  return (
    <header className="nav" data-scrolled={scrolled || undefined} data-open={open || undefined} data-hidden={(hidden && !open) || undefined}>
      <div className="nav__bar">
        <nav className="nav__links nav__links--left" aria-label="Primary">
          {left.map(item)}
        </nav>

        <Link href={href(lang)} className="nav__logo" aria-label={t.home} onClick={() => setOpen(false)}>
          <img className="nav__logo-white" src="/img/logo-mark-white.webp" alt="" width={720} height={553} />
          <img className="nav__logo-color" src="/img/logo-mark.webp" alt="" width={720} height={553} />
        </Link>

        <nav className="nav__links nav__links--right" aria-label="Secondary">
          {right.map(item)}
          {langSwitch}
          <a className="btn btn--primary btn--sm" href={SITE.booking} target="_blank" rel="noopener">
            {t.book}
          </a>
        </nav>

        <button type="button" className="nav__burger" aria-expanded={open} aria-controls="nav-drawer" onClick={() => setOpen((v) => !v)}>
          <span className="sr-only">{open ? t.close : t.menu}</span>
          <span className="nav__burger-lines" aria-hidden="true" />
        </button>
      </div>

      <div className="nav__drawer" id="nav-drawer" hidden={!open}>
        <nav className="nav__drawer-links" aria-label="Mobile">
          {[...left, ...right].map(item)}
        </nav>
        <div className="nav__drawer-actions">
          <a className="btn btn--primary" href={SITE.booking} target="_blank" rel="noopener">
            {c.book}
          </a>
          <a className="btn btn--outline-light" href={waLink(c.waMessage)} target="_blank" rel="noopener">
            <IconWhatsApp /> WhatsApp
          </a>
        </div>
        <p className="nav__drawer-info">
          <a href={`tel:${SITE.phoneIntl}`}>{SITE.phoneDisplay}</a>
          <span>
            {c.openDaily} · {c.hoursValue}
          </span>
        </p>
        {langSwitch}
      </div>
    </header>
  );
}
