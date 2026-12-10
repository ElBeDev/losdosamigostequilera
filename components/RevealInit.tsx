"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

/** Activa la aparición suave de [data-reveal] y pausa las animaciones que quedan fuera de pantalla. */
export default function RevealInit() {
  const pathname = usePathname();

  useEffect(() => {
    const els = document.querySelectorAll<HTMLElement>("[data-reveal]:not([data-in])");
    if (!("IntersectionObserver" in window)) {
      els.forEach((el) => (el.dataset.in = "1"));
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            (e.target as HTMLElement).dataset.in = "1";
            io.unobserve(e.target);
          }
        }
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.08 },
    );
    els.forEach((el) => io.observe(el));

    // Pausa las animaciones continuas (papel picado, carrusel, zoom de portada)
    // cuando no están en pantalla: ahorra batería y CPU, sobre todo en teléfono.
    const loops = document.querySelectorAll<HTMLElement>(".picado, .marquee, .hero__media");
    const pause = new IntersectionObserver(
      (entries) => {
        for (const e of entries) (e.target as HTMLElement).toggleAttribute("data-offscreen", !e.isIntersecting);
      },
      { rootMargin: "120px 0px" },
    );
    loops.forEach((el) => pause.observe(el));

    return () => {
      io.disconnect();
      pause.disconnect();
    };
  }, [pathname]);

  return null;
}
