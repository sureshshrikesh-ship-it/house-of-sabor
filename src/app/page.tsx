/* eslint-disable @next/next/no-img-element -- static export, images are pre-sized in /public */
import { Nav } from "@/components/Nav";
import { Doodle } from "@/components/Doodle";
import { Stamp } from "@/components/Stamp";
import { site, signature, mealDeal, fullMenu, gallery } from "@/content/site";

function CheckerBand() {
  return <div className="checker" aria-hidden="true" />;
}

function VegMark({ veg, compact = false }: { veg: boolean; compact?: boolean }) {
  return (
    <span className={`vegmark ${veg ? "vegmark--veg" : "vegmark--nonveg"}`}>
      <span className="vegmark__dot" aria-hidden="true" />
      <span className={compact ? "sr-only" : undefined}>{veg ? "Veg" : "Non-veg"}</span>
    </span>
  );
}

const rupee = (n: number) => `₹${n}`;

const restaurantSchema = {
  "@context": "https://schema.org",
  "@type": "Restaurant",
  name: site.name,
  servesCuisine: ["Cuban sandwiches", "Sandwiches", "Wings", "Loaded fries"],
  telephone: "+918217762185",
  email: site.contact.email,
  priceRange: site.location.priceRange,
  address: {
    "@type": "PostalAddress",
    streetAddress: "Amruthahalli Main Rd, Hoodi Layout, Jakkuru Layout, Jakkuru",
    addressLocality: "Bengaluru",
    addressRegion: "Karnataka",
    postalCode: "560092",
    addressCountry: "IN",
  },
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
      opens: "14:00",
      closes: "22:00",
    },
  ],
  sameAs: [site.contact.instagramHref],
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(restaurantSchema).replace(/</g, "\\u003c") }}
      />
      <a className="skip" href="#main">
        Skip to content
      </a>
      <Nav />

      <main id="main">
        {/* HERO: Lights on */}
        <section className="hero" id="top" aria-labelledby="hero-title">
          <div className="hero__pattern" aria-hidden="true" />
          <div className="hero__photo">
            <img
              src="/photos/hero-chick-fix.jpg"
              alt="The Chick Fix cut open: pressed bread, chicken, pepperoni and coriander pesto"
              width={1066}
              height={1600}
              fetchPriority="high"
            />
          </div>
          <div className="hero__inner">
            <h1 className="neon" id="hero-title">
              <span className="neon__white">A little chaos.</span>
              <span className="neon__red">A lot of flavour.</span>
            </h1>
            <p className="hero__kannada" lang="kn">
              {site.nameKannada}
            </p>
            <p className="hero__sub">Cuban-pressed sandwiches, wings and loaded fries in Bengaluru.</p>
            <div className="hero__actions">
              <a className="btn btn--red" href={site.ordering.primary.href}>
                Order now
              </a>
              <a className="btn btn--ghost" href="#menu">
                See the menu
              </a>
            </div>
          </div>
        </section>

        <CheckerBand />

        {/* STORY / INTRO */}
        <section className="intro" id="story" aria-labelledby="intro-title">
          <div className="intro__text">
            <h2 className="intro__title" id="intro-title">
              Cubanos with <span className="intro__accent">a lot to say</span>
            </h2>
            <p className="intro__kannada" lang="kn">
              {site.taglineKannada}
            </p>
            <p className="intro__body">
              House of Sabor makes Cuban-pressed sandwiches in Bengaluru. Slow-braised lamb,
              spice-marinated chicken, wild mushrooms and paneer go between the bread with
              house-pickled veg and sauces we make ourselves, then into the press until it&apos;s
              crisp on the outside and melting in the middle.
            </p>
            <p className="intro__body">Sabor means flavour. We take that personally.</p>
            <div className="intro__actions">
              <a className="btn btn--red" href={site.ordering.primary.href}>
                Order now
              </a>
              <a className="btn btn--ink" href="#menu">
                See the menu
              </a>
            </div>
          </div>

          <div className="intro__visual">
            <svg className="intro__squiggle" viewBox="0 0 220 120" aria-hidden="true">
              <path
                d="M210 20c-30-20-80-10-80 25s45 40 50 10-50-35-90-5-30 60-75 50"
                fill="none"
                stroke="currentColor"
                strokeWidth="5"
                strokeLinecap="round"
              />
              <path d="M22 88l-8 13 15 2" fill="none" stroke="currentColor" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            <figure className="intro__photo">
              <img
                className="intro__img"
                src="/photos/neon-sign.jpg"
                alt="The House of Sabor neon sign glowing in the shop"
                width={900}
                height={900}
                loading="lazy"
              />
            </figure>
            <p className="sticker sticker--caution" aria-hidden="true">
              <span>Caution!</span> Flavour inside
            </p>
          </div>
        </section>

        {/* MENU */}
        <section className="menu" id="menu" aria-labelledby="menu-title">
          <div className="edge edge--left" aria-hidden="true" />
          <div className="edge edge--right" aria-hidden="true" />

          <div className="menu__head">
            <Doodle name="onion" className="menu__doodle menu__doodle--onion" tilt={-10} />
            <h2 className="menu__title" id="menu-title">
              The Cubanos
            </h2>
            <Doodle name="pepper" className="menu__doodle menu__doodle--pepper" tilt={18} />
          </div>

          <ul className="menu__grid">
            {signature.map((item) => (
              <li key={item.name} className={`ticket ticket--${item.tone}`}>
                <div className="ticket__panel">
                  {item.badge ? <span className="ticket__badge">{item.badge}</span> : null}
                  {item.photo ? (
                    <img
                      className="ticket__photo"
                      src={item.photo.src}
                      alt={item.photo.alt}
                      width={640}
                      height={640}
                      loading="lazy"
                    />
                  ) : (
                    <Doodle name={item.doodle} className="ticket__doodle" />
                  )}
                  <h3 className="ticket__name">{item.name}</h3>
                  <p className="ticket__line">{item.line}</p>
                  <div className="ticket__foot">
                    <VegMark veg={item.veg} />
                    <span className="ticket__price">{rupee(item.price)}</span>
                  </div>
                </div>
              </li>
            ))}
          </ul>

          <div className="meal">
            <Doodle name="fries" className="meal__doodle" tilt={-8} />
            <div className="meal__text">
              <p className="meal__title">{mealDeal.title}</p>
              <p className="meal__line">{mealDeal.line}</p>
            </div>
            <p className="meal__price">
              <span className="meal__plus">+</span>
              {rupee(mealDeal.price)}
            </p>
          </div>

          <div className="board" aria-labelledby="board-title">
            <h3 className="board__title" id="board-title">
              Also on the menu
            </h3>
            <div className="board__grid">
              {fullMenu.map((group) => (
                <section key={group.title} className="board__group" aria-label={group.title}>
                  <h4 className="board__group-title">{group.title}</h4>
                  <ul className="board__list">
                    {group.items.map((it) => (
                      <li key={it.name} className="board__item">
                        <div className="board__row">
                          {it.veg === undefined ? null : <VegMark veg={it.veg} compact />}
                          <span className="board__name">
                            {it.name}
                            {it.spicy ? <Doodle name="chilli" className="board__chilli" title="Spicy" /> : null}
                          </span>
                          {it.badge ? <span className="board__badge">{it.badge}</span> : null}
                          <span className="board__dots" aria-hidden="true" />
                          <span className="board__price">{rupee(it.price)}</span>
                        </div>
                        <p className="board__line">{it.line}</p>
                      </li>
                    ))}
                  </ul>
                </section>
              ))}
            </div>
          </div>

          <div className="menu__cta">
            <a className="btn btn--red btn--lg" href={site.ordering.primary.href}>
              Order now
            </a>
          </div>
        </section>

        <CheckerBand />

        {/* GALLERY */}
        <section className="gallery" id="gallery" aria-labelledby="gallery-title">
          <div className="gallery__head">
            <h2 className="gallery__title" id="gallery-title">
              Straight from the house
            </h2>
            <svg className="gallery__arrow" viewBox="0 0 140 110" aria-hidden="true">
              <path d="M8 18c60-20 120 0 115 45-3 30-35 40-55 32" fill="none" stroke="currentColor" strokeWidth="5" strokeLinecap="round" />
              <path d="M80 82l-14 13 18 6" fill="none" stroke="currentColor" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </div>

          <ul className="gallery__grid">
            {gallery.map((p) => (
              <li key={p.src} className={`gallery__item${p.size ? ` gallery__item--${p.size}` : ""}`}>
                <img src={p.src} alt={p.alt} width={p.width} height={p.height} loading="lazy" decoding="async" />
              </li>
            ))}
          </ul>

          <div className="gallery__cta">
            <a className="btn btn--red" href={site.contact.instagramHref} target="_blank" rel="noreferrer">
              Follow {site.contact.instagram}
            </a>
          </div>
        </section>

        {/* FIND US */}
        <section className="find" id="find-us" aria-labelledby="find-title">
          <svg className="find__squiggle" viewBox="0 0 260 200" aria-hidden="true">
            <path
              d="M10 30c20 60 90 100 110 60s-60-60-60-10 80 110 140 70"
              fill="none"
              stroke="currentColor"
              strokeWidth="5"
              strokeLinecap="round"
            />
            <path d="M190 135l14 17-21 5" fill="none" stroke="currentColor" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>

          <div className="find__head">
            <h2 className="find__title" id="find-title">
              Find the house
            </h2>
            <Stamp className="find__stamp" text="WHEN CRAVINGS COME CALLING ★ " center="BLR" />
          </div>

          <div className="find__cols">
            <div className="find__col">
              <h3 className="find__label">Where</h3>
              <address className="find__text">
                {site.location.lines.map((l) => (
                  <span key={l}>{l}</span>
                ))}
              </address>
            </div>
            <div className="find__col">
              <h3 className="find__label">When</h3>
              <dl className="find__text find__hours">
                {site.location.hours.map((h) => (
                  <div key={h.days}>
                    <dt>{h.days}</dt>
                    <dd>{h.time}</dd>
                  </div>
                ))}
              </dl>
              <p className="find__price">Most orders {site.location.priceRange}</p>
            </div>
            <div className="find__col">
              <h3 className="find__label">Say hello</h3>
              <ul className="find__text find__contact">
                <li>
                  <a href={site.contact.phoneHref}>{site.contact.phone}</a>
                </li>
                <li>
                  <a href={site.contact.whatsappHref} target="_blank" rel="noreferrer">
                    WhatsApp us
                  </a>
                </li>
                <li>
                  <a href={`mailto:${site.contact.email}`}>{site.contact.email}</a>
                </li>
                <li>
                  <a href={site.contact.instagramHref} target="_blank" rel="noreferrer">
                    {site.contact.instagram}
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="find__actions" id="order">
            <a className="btn btn--ink btn--lg" href={site.ordering.primary.href}>
              {site.ordering.primary.label}
            </a>
            <a className="btn btn--ink btn--lg" href={site.ordering.secondary.href}>
              {site.ordering.secondary.label}
            </a>
            <a className="btn btn--red btn--lg" href={site.location.mapsHref} target="_blank" rel="noreferrer">
              Get directions
            </a>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="footer__pattern" aria-hidden="true" />
        <div className="footer__inner">
          <img className="footer__logo" src="/brand/logo-on-dark.svg" alt="House of Sabor, crafted with flavour" width={140} height={175} />
          <div className="footer__words">
            <p className="footer__kannada" lang="kn">
              {site.nameKannada}
            </p>
            <p className="footer__motto">
              {site.motto[0]} <span>{site.motto[1]}</span>
            </p>
          </div>
          <p className="footer__small">© {new Date().getFullYear()} House of Sabor, Bengaluru</p>
        </div>
      </footer>
    </>
  );
}
