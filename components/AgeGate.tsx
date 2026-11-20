"use client";

import { useEffect, useRef, useState } from "react";
import type { Dict } from "@/content";

export const AGE_KEY = "l2a-age";

/**
 * Script que corre antes de pintar: marca <html data-js> y, si la persona
 * no ha confirmado su edad, <html data-age="pending">. El CSS muestra la
 * verificación solo en ese caso, así no hay parpadeo del contenido.
 */
export const ageGateScript = `(function(){var d=document.documentElement;d.dataset.js="1";try{if(localStorage.getItem("${AGE_KEY}")==="1"||sessionStorage.getItem("${AGE_KEY}")==="1")return}catch(e){}d.dataset.age="pending"})()`;

export default function AgeGate({ t }: { t: Dict["ageGate"] }) {
  const [denied, setDenied] = useState(false);
  const [remember, setRemember] = useState(true);
  const yesRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (document.documentElement.dataset.age === "pending") yesRef.current?.focus();
  }, []);

  function accept() {
    try {
      (remember ? localStorage : sessionStorage).setItem(AGE_KEY, "1");
    } catch {
      /* almacenamiento bloqueado: se deja pasar solo esta vez */
    }
    delete document.documentElement.dataset.age;
  }

  return (
    <div className="agegate" role="dialog" aria-modal="true" aria-labelledby="agegate-q">
      <div className="agegate__card">
        <img className="agegate__logo" src="/img/logo-full-white.webp" alt="Los 2 Amigos Tequila Museum & Tasting Gallery" width={220} height={220} />
        {denied ? (
          <p className="agegate__q" id="agegate-q" role="alert">
            {t.denied}
          </p>
        ) : (
          <>
            <p className="agegate__q" id="agegate-q">
              {t.question}
            </p>
            <div className="agegate__actions">
              <button ref={yesRef} type="button" className="btn btn--primary" onClick={accept}>
                {t.yes}
              </button>
              <button type="button" className="btn btn--ghost-light" onClick={() => setDenied(true)}>
                {t.no}
              </button>
            </div>
            <label className="agegate__remember">
              <input type="checkbox" checked={remember} onChange={(e) => setRemember(e.target.checked)} />
              <span>{t.remember}</span>
            </label>
          </>
        )}
        <p className="agegate__note">{t.note}</p>
      </div>
    </div>
  );
}
