import Link from "next/link";
import { getDict } from "@/content";
import { href, SITE, waLink, type ImageName, type Lang } from "@/content/site";
import { AgaveMark, IconArrow, IconCheck, IconInstagram, IconWhatsApp } from "./Icons";
import { CocktailCards, ProcessSlider, ProductPanel, RangeTabs } from "./Interactive";
import PapelPicado from "./PapelPicado";
import Pic from "./Pic";
import { ContactCards, Marquee, Reviews, Steps, VisitBlock } from "./Sections";
import { BookBand, PageHero, Shell } from "./Shell";

const SOCIAL: ImageName[] = ["group-bar", "pinata", "friends", "tasting-table", "trio", "sombreros", "garden-wide", "group-umbrella", "pipon", "tahona-sq"];

/* ───────────────────────────── Inicio ───────────────────────────── */

export function HomePage({ lang }: { lang: Lang }) {
  const t = getDict(lang);
  const h = t.home;
  return (
    <Shell lang={lang} t={t}>
      <section className="hero">
        <div className="hero__media">
          <Pic name="hero" lang={lang} priority sizes="100vw" />
        </div>
        <div className="hero__shade" />
        <div className="hero__content">
          <p className="eyebrow">{h.hero.eyebrow}</p>
          <h1 className="display display--xl">
            {h.hero.title.map((line) => (
              <span key={line}>{line}</span>
            ))}
          </h1>
          <p className="lead">{h.hero.body}</p>
          <div className="actions actions--center">
            <a className="btn btn--primary" href={SITE.booking} target="_blank" rel="noopener">
              {t.common.book}
            </a>
            <Link className="link link--light" href={href(lang, "experience")}>
              {h.hero.secondary}
            </Link>
          </div>
          <p className="hero__note">
            {t.common.noFee} · {t.common.openDaily} · {t.common.hoursValue}
          </p>
        </div>
        <PapelPicado className="hero__picado" />
      </section>

      <section className="section section--after-hero">
        <div className="container">
          <header className="section__head" data-reveal>
            <h2 className="display display--lg">{h.range.title}</h2>
            <p className="lead">{h.range.body}</p>
          </header>
          <div data-reveal>
            <RangeTabs lang={lang} t={t.products} tabs={h.range.tabs} />
          </div>
          <div className="actions actions--center" data-reveal>
            <Link className="btn btn--outline" href={href(lang, "tequilas")}>
              {h.range.cta}
            </Link>
          </div>
          <p className="strip" data-reveal>
            <span>{h.range.stripLeft}</span>
            <AgaveMark />
            <span>{h.range.stripRight}</span>
          </p>
        </div>
      </section>

      <section className="split">
        <div className="split__media">
          <Pic name="tahona" lang={lang} sizes="(min-width: 900px) 50vw, 100vw" />
        </div>
        <div className="split__panel">
          <div data-reveal>
            <AgaveMark className="split__mark" />
            <p className="eyebrow">{h.quote.eyebrow}</p>
            <h2 className="display display--md">{h.quote.title}</h2>
            <span className="dots" aria-hidden="true" />
            <p>{h.quote.body}</p>
            <Link className="link link--light" href={href(lang, "story")}>
              {h.quote.cta}
            </Link>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <header className="section__head" data-reveal>
            <h2 className="display display--lg">{h.experience.title}</h2>
            <p className="lead">{h.experience.body}</p>
          </header>
          <Steps t={t} lang={lang} />
          <div className="actions actions--center" data-reveal>
            <a className="btn btn--primary" href={SITE.booking} target="_blank" rel="noopener">
              {t.common.book}
            </a>
            <Link className="btn btn--outline" href={href(lang, "experience")}>
              {h.experience.cta}
            </Link>
          </div>
        </div>
      </section>

      <section className="facts-wrap">
        <ul className="container facts">
          {h.facts.map((f, i) => (
            <li key={f.label} className="fact" data-reveal style={{ transitionDelay: `${i * 80}ms` }}>
              <span className="fact__big">{f.big}</span>
              <span className="fact__label">{f.label}</span>
              <span className="fact__sub">{f.sub}</span>
            </li>
          ))}
        </ul>
      </section>

      <section className="section">
        <div className="container">
          <header className="section__head" data-reveal>
            <h2 className="display display--lg">{h.cocktails.title}</h2>
            <p className="lead">{h.cocktails.body}</p>
          </header>
          <div data-reveal>
            <CocktailCards items={t.cocktails} t={t.common} limit={3} />
          </div>
          <div className="actions actions--center" data-reveal>
            <Link className="btn btn--outline" href={href(lang, "cocktails")}>
              {h.cocktails.cta}
            </Link>
          </div>
        </div>
      </section>

      <Reviews t={t} />

      <VisitBlock t={t} title={h.visit.title} body={h.visit.body} />

      <section className="section section--social">
        <header className="section__head" data-reveal>
          <h2 className="display display--lg">{h.social.title}</h2>
          <a className="social-handle" href={SITE.instagram} target="_blank" rel="noopener">
            <IconInstagram /> {SITE.instagramHandle}
          </a>
        </header>
        <Marquee lang={lang} names={SOCIAL} />
      </section>
    </Shell>
  );
}

/* ───────────────────────────── La experiencia ───────────────────────────── */

export function ExperiencePage({ lang }: { lang: Lang }) {
  const t = getDict(lang);
  const p = t.experiencePage;
  return (
    <Shell lang={lang} t={t}>
      <PageHero title={p.heroTitle} image="patio" lang={lang} />

      <section className="section section--after-hero">
        <div className="container intro">
          <div className="intro__text" data-reveal>
            <h2 className="display display--md">{p.intro.title}</h2>
            <p className="lead">{p.intro.body}</p>
            <dl className="practical">
              {p.practical.map((x) => (
                <div key={x.label}>
                  <dt>{x.label}</dt>
                  <dd>{x.value}</dd>
                </div>
              ))}
            </dl>
            <div className="actions">
              <a className="btn btn--primary" href={SITE.booking} target="_blank" rel="noopener">
                {t.common.book}
              </a>
              <a className="btn btn--outline" href={waLink(t.common.waMessage)} target="_blank" rel="noopener">
                <IconWhatsApp /> WhatsApp
              </a>
            </div>
          </div>
          <div className="intro__media intro__media--arch" data-reveal>
            <Pic name="bar" lang={lang} sizes="(min-width: 900px) 40vw, 100vw" />
          </div>
        </div>
      </section>

      <section className="section section--sand">
        <div className="container">
          <header className="section__head" data-reveal>
            <h2 className="display display--lg">{p.stepsTitle}</h2>
          </header>
          <Steps t={t} lang={lang} />
        </div>
      </section>

      <section className="split split--flip">
        <div className="split__media">
          <Pic name="tasting" lang={lang} sizes="(min-width: 900px) 50vw, 100vw" />
        </div>
        <div className="split__panel">
          <div data-reveal>
            <AgaveMark className="split__mark" />
            <h2 className="display display--md">{p.includedTitle}</h2>
            <span className="dots" aria-hidden="true" />
            <ul className="checks">
              {p.included.map((x) => (
                <li key={x}>
                  <IconCheck /> {x}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container container--narrow">
          <header className="section__head" data-reveal>
            <h2 className="display display--lg">{p.faqTitle}</h2>
          </header>
          <div className="faq" data-reveal>
            {p.faq.map((f) => (
              <details key={f.q}>
                <summary>{f.q}</summary>
                <p>{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <BookBand t={t} title={p.ctaTitle} body={p.ctaBody} />
    </Shell>
  );
}

/* ───────────────────────────── Nuestros tequilas ───────────────────────────── */

export function TequilasPage({ lang }: { lang: Lang }) {
  const t = getDict(lang);
  const p = t.tequilasPage;
  return (
    <Shell lang={lang} t={t}>
      <PageHero title={p.heroTitle} image="bottles" lang={lang} />

      <section className="section section--after-hero">
        <div className="container container--narrow">
          <header className="section__head" data-reveal>
            <p className="eyebrow eyebrow--ink">{SITE.houseBrand}</p>
            <h2 className="display display--md">{p.intro.title}</h2>
            <p className="lead">{p.intro.body}</p>
          </header>
        </div>
        <div className="container products">
          {t.products.tequila.map((x, i) => (
            <ProductPanel key={x.id} p={x} t={t.products} flip={i % 2 === 1} />
          ))}
        </div>
      </section>

      <section className="statement">
        <Pic name="anejo" lang={lang} className="statement__img" sizes="100vw" decorative />
        <div className="statement__shade" />
        <p className="statement__text" data-reveal>
          <span>{p.banner.small}</span>
          <strong>{p.banner.big}</strong>
        </p>
      </section>

      <section className="section">
        <div className="container products">
          {t.products.more.map((x, i) => (
            <ProductPanel key={x.id} p={x} t={t.products} flip={i % 2 === 0} />
          ))}
          <p className="fineprint">{p.disclaimer}</p>
        </div>
      </section>

      <BookBand t={t} title={p.buy.title} body={p.buy.body} />
    </Shell>
  );
}

/* ───────────────────────────── Nuestra historia ───────────────────────────── */

export function StoryPage({ lang }: { lang: Lang }) {
  const t = getDict(lang);
  const p = t.storyPage;
  return (
    <Shell lang={lang} t={t}>
      <PageHero title={p.heroTitle} image="vat" lang={lang} />

      <section className="section section--after-hero">
        <div className="container intro intro--media-first">
          <div className="intro__media" data-reveal>
            <Pic name="tour-talk" lang={lang} sizes="(min-width: 900px) 40vw, 100vw" />
          </div>
          <div className="intro__text intro__text--center" data-reveal>
            <AgaveMark className="intro__mark" />
            <span className="dots dots--ink" aria-hidden="true" />
            {p.intro.map((x) => (
              <p key={x} className="lead">
                {x}
              </p>
            ))}
          </div>
        </div>
      </section>

      <section className="statement">
        <Pic name="group-patio" lang={lang} className="statement__img" sizes="100vw" decorative />
        <div className="statement__shade" />
        <p className="statement__text" data-reveal>
          <span>{p.statement.small}</span>
          <strong>{p.statement.big}</strong>
        </p>
      </section>

      <section className="section section--deep">
        <div className="container">
          <header className="section__head" data-reveal>
            <h2 className="display display--lg">{p.processTitle}</h2>
            <p className="lead">{p.processBody}</p>
          </header>
          <div data-reveal>
            <ProcessSlider steps={p.process} lang={lang} t={t.common} />
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <header className="section__head" data-reveal>
            <h2 className="display display--lg">{p.peopleTitle}</h2>
            <p className="lead">{p.peopleBody}</p>
          </header>
          <ul className="people">
            {p.people.map((x, i) => (
              <li key={x.name} data-reveal style={{ transitionDelay: `${i * 80}ms` }}>
                <span className="people__name">{x.name}</span>
                <span className="people__role">{x.role}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="split">
        <div className="split__media">
          <Pic name="trio" lang={lang} sizes="(min-width: 900px) 50vw, 100vw" />
        </div>
        <div className="split__panel split__panel--pink">
          <div data-reveal>
            <h2 className="display display--md">{p.zoneTitle}</h2>
            <span className="dots" aria-hidden="true" />
            <p>{p.zoneBody}</p>
            <Link className="link link--light" href={href(lang, "experience")}>
              {t.nav.experience} <IconArrow />
            </Link>
          </div>
        </div>
      </section>

      <BookBand t={t} title={t.experiencePage.ctaTitle} body={t.experiencePage.ctaBody} />
    </Shell>
  );
}

/* ───────────────────────────── Cocteles ───────────────────────────── */

export function CocktailsPage({ lang }: { lang: Lang }) {
  const t = getDict(lang);
  const p = t.cocktailsPage;
  return (
    <Shell lang={lang} t={t}>
      <PageHero title={p.heroTitle} image="group-bar" lang={lang} />

      <section className="section section--after-hero">
        <div className="container">
          <header className="section__head" data-reveal>
            <h2 className="display display--md">{p.intro.title}</h2>
            <p className="lead">{p.intro.body}</p>
          </header>
          <div data-reveal>
            <CocktailCards items={t.cocktails} t={t.common} />
          </div>
          <p className="fineprint fineprint--center">{p.note}</p>
        </div>
      </section>

      <BookBand t={t} title={t.tequilasPage.buy.title} body={t.tequilasPage.buy.body} />
    </Shell>
  );
}

/* ───────────────────────────── Visítanos ───────────────────────────── */

export function VisitPage({ lang }: { lang: Lang }) {
  const t = getDict(lang);
  const p = t.visitPage;
  return (
    <Shell lang={lang} t={t}>
      <PageHero title={p.heroTitle} image="entrance" lang={lang} />

      <section className="section section--after-hero">
        <div className="container">
          <ContactCards t={t} />
          <p className="fineprint fineprint--center">{p.cards.hoursNote}</p>
        </div>
      </section>

      <VisitBlock t={t} title={p.intro.title} body={p.intro.body} />

      <section className="section">
        <div className="container container--narrow">
          <header className="section__head" data-reveal>
            <h2 className="display display--md">{p.nearTitle}</h2>
          </header>
          <ul className="near" data-reveal>
            {p.near.map((x) => (
              <li key={x}>{x}</li>
            ))}
          </ul>
        </div>
      </section>

      <BookBand t={t} title={t.experiencePage.ctaTitle} body={t.experiencePage.ctaBody} />
    </Shell>
  );
}
