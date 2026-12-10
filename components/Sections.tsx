import type { Dict } from "@/content";
import { SITE, waLink, type ImageName, type Lang } from "@/content/site";
import { IconClock, IconMail, IconPhone, IconPin, IconStar, IconWhatsApp } from "./Icons";
import Pic from "./Pic";

/** Los cuatro momentos de la visita. */
export function Steps({ t, lang }: { t: Dict; lang: Lang }) {
  return (
    <ol className="steps">
      {t.steps.map((s, i) => (
        <li key={s.n} className="step" data-reveal style={{ transitionDelay: `${i * 90}ms` }}>
          <div className="step__media">
            <Pic name={s.image as ImageName} lang={lang} sizes="(min-width: 1000px) 24vw, 46vw" mobile="96px" thumb />
            <span className="step__n" aria-hidden="true">
              {s.n}
            </span>
          </div>
          <h3 className="step__title">{s.title}</h3>
          <p>{s.body}</p>
        </li>
      ))}
    </ol>
  );
}

function Stars({ label }: { label: string }) {
  return (
    <span className="stars" role="img" aria-label={label}>
      {Array.from({ length: 5 }, (_, i) => (
        <IconStar key={i} />
      ))}
    </span>
  );
}

/** Reseñas reales, en su idioma original. */
export function Reviews({ t }: { t: Dict }) {
  return (
    <section className="section section--sand">
      <div className="container">
        <header className="section__head" data-reveal>
          <h2 className="display display--lg">{t.home.reviews.title}</h2>
          <p className="lead">{t.home.reviews.body}</p>
        </header>
        <ul className="reviews">
          {t.reviews.map((r, i) => (
            <li key={r.name} className="review" data-reveal style={{ transitionDelay: `${i * 80}ms` }}>
              <Stars label={t.common.stars} />
              <blockquote lang={/[áéíóúñ]|mejor/.test(r.quote) ? "es" : "en"}>“{r.quote}”</blockquote>
              <p className="review__by">
                {r.name} <span>· {r.source}</span>
              </p>
            </li>
          ))}
        </ul>
        <div className="actions actions--center" data-reveal>
          <a className="btn btn--outline" href={SITE.maps} target="_blank" rel="noopener">
            {t.home.reviews.google}
          </a>
          <a className="btn btn--outline" href={SITE.tripadvisor} target="_blank" rel="noopener">
            {t.home.reviews.tripadvisor}
          </a>
        </div>
      </div>
    </section>
  );
}

/** Datos para llegar + mapa. */
export function VisitBlock({ t, title, body, headingLevel = 2 }: { t: Dict; title: string; body: string; headingLevel?: 1 | 2 }) {
  const H = headingLevel === 1 ? "h1" : "h2";
  const v = t.visitPage.cards;
  return (
    <section className="section section--deep visit">
      <div className="container visit__grid">
        <div className="visit__info" data-reveal>
          <H className="display display--lg">{title}</H>
          <p className="lead">{body}</p>
          <dl className="visit__list">
            <div>
              <dt>
                <IconPin /> {v.address}
              </dt>
              <dd>
                {SITE.address.street}, {SITE.address.postalCode}
                <br />
                {SITE.address.city}, {SITE.address.region}
              </dd>
            </div>
            <div>
              <dt>
                <IconClock /> {v.hours}
              </dt>
              <dd>
                {t.common.openDaily}
                <br />
                {t.common.hoursValue}
              </dd>
            </div>
            <div>
              <dt>
                <IconPhone /> {v.contact}
              </dt>
              <dd>
                <a href={`tel:${SITE.phoneIntl}`}>{SITE.phoneDisplay}</a>
                <br />
                <a href={`mailto:${SITE.email}`}>{SITE.email}</a>
              </dd>
            </div>
          </dl>
          <div className="actions">
            <a className="btn btn--primary" href={SITE.booking} target="_blank" rel="noopener">
              {t.common.book}
            </a>
            <a className="btn btn--outline-light" href={SITE.maps} target="_blank" rel="noopener">
              {t.common.directions}
            </a>
          </div>
        </div>
        <div className="visit__map" data-reveal>
          <iframe src={SITE.mapsEmbed} title={t.visitPage.mapTitle} loading="lazy" referrerPolicy="no-referrer-when-downgrade" allowFullScreen />
          {/* En pantallas táctiles el mapa no atrapa el scroll: un toque abre Google Maps. */}
          <a className="visit__map-tap" href={SITE.maps} target="_blank" rel="noopener">
            <span>
              <IconPin /> {t.common.directions}
            </span>
          </a>
        </div>
      </div>
    </section>
  );
}

/** Tarjetas de contacto de la página Visítanos. */
export function ContactCards({ t }: { t: Dict }) {
  const v = t.visitPage.cards;
  return (
    <ul className="cards">
      <li className="card" data-reveal>
        <IconWhatsApp className="card__icon" />
        <h3>WhatsApp</h3>
        <p>{SITE.phoneDisplay}</p>
        <a className="link" href={waLink(t.common.waMessage)} target="_blank" rel="noopener">
          {t.common.whatsapp}
        </a>
      </li>
      <li className="card" data-reveal>
        <IconPhone className="card__icon" />
        <h3>{t.common.call}</h3>
        <p>{SITE.phoneDisplay}</p>
        <a className="link" href={`tel:${SITE.phoneIntl}`}>
          {t.common.call}
        </a>
      </li>
      <li className="card" data-reveal>
        <IconMail className="card__icon" />
        <h3>Email</h3>
        <p className="card__break">{SITE.email}</p>
        <a className="link" href={`mailto:${SITE.email}`}>
          Email
        </a>
      </li>
      <li className="card card--accent" data-reveal>
        <IconPin className="card__icon" />
        <h3>{v.pickup}</h3>
        <p>{v.pickupBody}</p>
        <a className="link" href={waLink(t.common.waPickup)} target="_blank" rel="noopener">
          {v.pickupCta}
        </a>
      </li>
    </ul>
  );
}

/** Carrusel infinito de fotos de visitantes. */
export function Marquee({ lang, names }: { lang: Lang; names: ImageName[] }) {
  const row = (hidden: boolean) =>
    names.map((n, i) => (
      <li key={`${n}-${hidden}`} className={i % 2 ? "marquee__item marquee__item--low" : "marquee__item"} aria-hidden={hidden || undefined}>
        <Pic name={n} lang={lang} sizes="280px" mobile="170px" thumb decorative={hidden} />
      </li>
    ));
  return (
    <div className="marquee">
      <ul className="marquee__track">
        {row(false)}
        {row(true)}
      </ul>
    </div>
  );
}
