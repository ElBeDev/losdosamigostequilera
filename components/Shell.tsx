import Link from "next/link";
import type { ReactNode } from "react";
import type { Dict } from "@/content";
import { href, SITE, waLink, type ImageName, type Lang, type Route } from "@/content/site";
import AgeGate from "./AgeGate";
import Header from "./Header";
import MobileBar from "./MobileBar";
import { AgaveMark, IconFacebook, IconInstagram, IconTripadvisor, IconWhatsApp } from "./Icons";
import PapelPicado from "./PapelPicado";
import Pic from "./Pic";
import RevealInit from "./RevealInit";

/** Estructura común de todas las páginas. */
export function Shell({ lang, t, children }: { lang: Lang; t: Dict; children: ReactNode }) {
  return (
    <>
      <a className="skip" href="#main">
        {t.common.skip}
      </a>
      <AgeGate t={t.ageGate} />
      <Header lang={lang} t={t.nav} c={t.common} />
      <main id="main">{children}</main>
      <Footer lang={lang} t={t} />
      <a className="wa-fab" href={waLink(t.common.waMessage)} target="_blank" rel="noopener" aria-label={t.common.whatsapp}>
        <IconWhatsApp />
      </a>
      <MobileBar t={t.common} />
      <RevealInit />
    </>
  );
}

function Footer({ lang, t }: { lang: Lang; t: Dict }) {
  const routes: Route[] = ["experience", "tequilas", "story", "cocktails", "visit"];
  return (
    <footer className="footer">
      <PapelPicado string="light" className="footer__picado" />
      <div className="container footer__grid">
        <nav className="footer__nav" aria-label="Footer">
          {routes.map((r) => (
            <Link key={r} href={href(lang, r)}>
              {t.nav[r as Exclude<Route, "">]}
            </Link>
          ))}
        </nav>

        <div className="footer__brand">
          <img src="/img/logo-full-white.webp" alt={SITE.name} width={200} height={200} loading="lazy" />
          <a className="btn btn--outline-light" href={SITE.booking} target="_blank" rel="noopener">
            {t.common.bookShort}
          </a>
        </div>

        <div className="footer__contact">
          <div className="footer__social">
            <a href={SITE.instagram} target="_blank" rel="noopener" aria-label="Instagram">
              <IconInstagram />
            </a>
            <a href={SITE.facebook} target="_blank" rel="noopener" aria-label="Facebook">
              <IconFacebook />
            </a>
            <a href={SITE.tripadvisor} target="_blank" rel="noopener" aria-label="Tripadvisor">
              <IconTripadvisor />
            </a>
            <a href={waLink(t.common.waMessage)} target="_blank" rel="noopener" aria-label="WhatsApp">
              <IconWhatsApp />
            </a>
          </div>
          <p className="footer__handle">{SITE.instagramHandle}</p>
          <address>
            {SITE.address.street}
            <br />
            {SITE.address.city}, {SITE.address.region}
            <br />
            <a href={`tel:${SITE.phoneIntl}`}>{SITE.phoneDisplay}</a>
            <br />
            {t.common.openDaily} · {t.common.hoursValue}
          </address>
        </div>
      </div>

      <div className="footer__art" aria-hidden="true">
        <AgaveMark />
        <AgaveMark />
        <AgaveMark />
      </div>

      <div className="footer__legal">
        <p>
          © {new Date().getFullYear()} {SITE.name}. {t.footer.rights}
        </p>
        <p>
          <strong>{t.footer.responsibly}</strong> {t.footer.adults}
        </p>
      </div>
    </footer>
  );
}

/** Encabezado de las páginas interiores. */
export function PageHero({ title, image, lang }: { title: string; image: ImageName; lang: Lang }) {
  return (
    <section className="page-hero">
      <Pic name={image} lang={lang} className="page-hero__img" priority decorative />
      <div className="page-hero__shade" />
      <h1 className="display page-hero__title">{title}</h1>
      <PapelPicado className="page-hero__picado" />
    </section>
  );
}

/** Banda final con llamada a reservar. */
export function BookBand({ t, title, body }: { t: Dict; title: string; body: string }) {
  return (
    <section className="band">
      <div className="container band__inner" data-reveal>
        <AgaveMark className="band__mark" />
        <h2 className="display display--md">{title}</h2>
        <p className="lead">{body}</p>
        <div className="actions">
          <a className="btn btn--primary" href={SITE.booking} target="_blank" rel="noopener">
            {t.common.book}
          </a>
          <a className="btn btn--outline-light" href={waLink(t.common.waMessage)} target="_blank" rel="noopener">
            <IconWhatsApp /> {t.common.whatsapp}
          </a>
        </div>
        <p className="band__note">{t.common.noFee}</p>
      </div>
    </section>
  );
}
