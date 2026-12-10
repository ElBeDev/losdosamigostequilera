"use client";

import { useEffect, useState } from "react";
import type { Dict } from "@/content";
import { SITE, waLink } from "@/content/site";
import { IconWhatsApp } from "./Icons";

/**
 * Barra fija inferior en teléfono: WhatsApp + Reservar siempre a la mano.
 * Aparece al pasar la portada (que ya tiene su propio botón de reservar).
 */
export default function MobileBar({ t }: { t: Dict["common"] }) {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > window.innerHeight * 0.6);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div className="mbar" data-show={show || undefined} inert={!show}>
      <a className="mbar__wa" href={waLink(t.waMessage)} target="_blank" rel="noopener" aria-label={t.whatsapp}>
        <IconWhatsApp /> WhatsApp
      </a>
      <a className="mbar__book" href={SITE.booking} target="_blank" rel="noopener">
        {t.book}
      </a>
    </div>
  );
}
