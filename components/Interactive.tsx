"use client";

import Link from "next/link";
import { useId, useRef, useState } from "react";
import type { Dict } from "@/content";
import { href, type ImageName, type Lang } from "@/content/site";
import Bottle, { ARCH, type BottleKind } from "./Bottle";
import Glass, { GLASS_BG, type GlassKind } from "./Glass";
import { IconArrow, IconCheck } from "./Icons";
import Pic from "./Pic";

type Product = Dict["products"]["tequila"][number] & { kicker?: string };

/* ───────────── Pestañas con tarjetas de arco (inicio) ───────────── */

export function RangeTabs({ lang, t, tabs }: { lang: Lang; t: Dict["products"]; tabs: string[] }) {
  const [active, setActive] = useState(0);
  const uid = useId();
  const groups: Product[][] = [t.tequila, t.more];

  return (
    <div className="range">
      <div className="tabs" role="tablist">
        {tabs.map((label, i) => (
          <button
            key={label}
            type="button"
            role="tab"
            id={`${uid}-tab-${i}`}
            aria-selected={active === i}
            aria-controls={`${uid}-panel-${i}`}
            tabIndex={active === i ? 0 : -1}
            className="tabs__btn"
            onClick={() => setActive(i)}
            onKeyDown={(e) => {
              if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
                const next = (i + (e.key === "ArrowRight" ? 1 : tabs.length - 1)) % tabs.length;
                setActive(next);
                document.getElementById(`${uid}-tab-${next}`)?.focus();
              }
            }}
          >
            {label}
          </button>
        ))}
      </div>

      {groups.map((items, i) => (
        <div key={i} role="tabpanel" id={`${uid}-panel-${i}`} aria-labelledby={`${uid}-tab-${i}`} hidden={active !== i} className="arches">
          {items.map((p) => (
            <Link key={p.id} href={`${href(lang, "tequilas")}#${p.id}`} className="arch-card">
              <span className="arch-card__arch" style={{ background: ARCH[p.id as BottleKind] }}>
                <Bottle kind={p.id as BottleKind} uid={`home${i}`} />
              </span>
              <span className="arch-card__kicker">{p.kicker ?? t.kicker}</span>
              <span className="arch-card__name">{p.name}</span>
              <span className="arch-card__text">{p.short}</span>
            </Link>
          ))}
        </div>
      ))}
    </div>
  );
}

/* ───────────── Panel grande de producto (página de tequilas) ───────────── */

export function ProductPanel({ p, t, flip }: { p: Product; t: Dict["products"]; flip?: boolean }) {
  const [tab, setTab] = useState<"overview" | "taste" | "how">("overview");
  const uid = useId();
  const keys = ["overview", "taste", "how"] as const;
  const kind = p.id as BottleKind;

  return (
    <article className={`product ${flip ? "product--flip" : ""}`} id={p.id} data-reveal>
      <div className="product__media">
        <Bottle kind={kind} uid="panel" />
      </div>
      <div className="product__panel" style={{ background: ARCH[kind] }} data-tone={kind}>
        <p className="product__kicker">{p.kicker ?? t.kicker}</p>
        <h2 className="display display--md product__name">{p.name}</h2>
        <p className="product__short">{p.short}</p>
        <div className="chips" role="tablist">
          {keys.map((k) => (
            <button key={k} type="button" role="tab" id={`${uid}-${k}`} aria-selected={tab === k} aria-controls={`${uid}-list`} className="chips__btn" onClick={() => setTab(k)}>
              {t.tabs[k]}
            </button>
          ))}
        </div>
        <ul className="product__list" id={`${uid}-list`} role="tabpanel" aria-labelledby={`${uid}-${tab}`}>
          {p[tab].map((line) => (
            <li key={line}>
              <IconCheck /> {line}
            </li>
          ))}
        </ul>
      </div>
    </article>
  );
}

/* ───────────── Tarjetas de coctel con receta en ventana ───────────── */

export function CocktailCards({ items, t, limit }: { items: Dict["cocktails"]; t: Dict["common"]; limit?: number }) {
  const [current, setCurrent] = useState<Dict["cocktails"][number] | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const list = limit ? items.slice(0, limit) : items;

  function open(c: Dict["cocktails"][number]) {
    setCurrent(c);
    dialog.current?.showModal();
  }

  return (
    <>
      <div className="cocktails" data-count={list.length}>
        {list.map((c) => (
          <button key={c.id} type="button" className="cocktail" onClick={() => open(c)} aria-haspopup="dialog">
            <span className="cocktail__art" style={{ background: GLASS_BG[c.id as GlassKind] }}>
              <Glass kind={c.id as GlassKind} />
            </span>
            <span className="cocktail__name">{c.name}</span>
            <span className="cocktail__with">{c.with}</span>
            <span className="cocktail__more">
              {t.recipe} <IconArrow />
            </span>
          </button>
        ))}
      </div>

      <dialog
        ref={dialog}
        className="recipe"
        aria-labelledby="recipe-title"
        onClick={(e) => {
          // Clic fuera de la tarjeta cierra la ventana.
          if (e.target === dialog.current) dialog.current?.close();
        }}
      >
        {current && (
          <div className="recipe__card">
            <form method="dialog">
              <button className="recipe__close" aria-label={t.close}>
                ×
              </button>
            </form>
            <div className="recipe__art" style={{ background: GLASS_BG[current.id as GlassKind] }}>
              <Glass kind={current.id as GlassKind} />
            </div>
            <div className="recipe__body">
              <p className="eyebrow eyebrow--ink">
                {current.with} · {current.glass}
              </p>
              <h3 className="display display--sm" id="recipe-title">
                {current.name}
              </h3>
              <h4>{t.ingredients}</h4>
              <ul>
                {current.ingredients.map((i) => (
                  <li key={i}>{i}</li>
                ))}
              </ul>
              <h4>{t.method}</h4>
              <p>{current.method}</p>
            </div>
          </div>
        )}
      </dialog>
    </>
  );
}

/* ───────────── Proceso en pasos con pestañas y flechas (historia) ───────────── */

export function ProcessSlider({ steps, lang, t }: { steps: Dict["storyPage"]["process"]; lang: Lang; t: Dict["common"] }) {
  const [i, setI] = useState(0);
  const uid = useId();
  const go = (n: number) => setI((n + steps.length) % steps.length);
  const s = steps[i];

  return (
    <div className="process">
      <div className="process__tabs" role="tablist">
        {steps.map((st, n) => (
          <button key={st.tab} type="button" role="tab" id={`${uid}-t${n}`} aria-selected={i === n} aria-controls={`${uid}-p`} className="process__tab" onClick={() => setI(n)}>
            <span className="process__num">{String(n + 1).padStart(2, "0")}</span>
            {st.tab}
          </button>
        ))}
      </div>
      <div className="process__stage" id={`${uid}-p`} role="tabpanel" aria-labelledby={`${uid}-t${i}`} aria-live="polite">
        <div className="process__media" key={s.image}>
          <Pic name={s.image as ImageName} lang={lang} sizes="(min-width: 900px) 46vw, 100vw" />
        </div>
        <div className="process__text" key={s.title}>
          <p className="process__count">
            {String(i + 1).padStart(2, "0")} / {String(steps.length).padStart(2, "0")}
          </p>
          <h3 className="display display--sm">{s.title}</h3>
          <p>{s.body}</p>
          <div className="process__arrows">
            <button type="button" onClick={() => go(i - 1)} aria-label={t.prev}>
              <IconArrow className="flip" />
            </button>
            <button type="button" onClick={() => go(i + 1)} aria-label={t.next}>
              <IconArrow />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
