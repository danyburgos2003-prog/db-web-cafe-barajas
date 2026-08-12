"use client";

import { useState } from "react";

const mapsUrl =
  "https://www.google.com/maps/place/Cafe+Barajas/@19.4117445,-99.1653419,17z/data=!3m1!4b1!4m6!3m5!1s0x85d1ff3e5d1fe2b5:0x8a0b6245619296c6!8m2!3d19.4117445!4d-99.162767!16s%2Fg%2F11dxhch_h_?entry=ttu&g_ep=EgoyMDI2MDgwOS4wIKXMDSoASAFQAw%3D%3D";

const instagramUrl = "https://www.instagram.com/cafe_barajas/";

const copy = {
  es: {
    bannerTitle: "Propuesta digital exclusiva para Café Barajas",
    bannerCredit: "Preparada por Daniela Burgos",
    nav: {
      story: "La casa",
      coffee: "El café",
      menu: "Menú",
      visit: "Visítanos",
    },
    eyebrow: "Roma Norte · Ciudad de México",
    heroTitleA: "Café con",
    heroTitleB: "carácter.",
    heroText:
      "Granos de México, métodos que respetan cada origen y un espacio hecho para bajar el ritmo. Sin pretensión. Con oficio.",
    heroCta: "Cómo llegar",
    heroSecondary: "Ver el café",
    badge: "Café de especialidad · México",
    introKicker: "Una barra, muchas maneras de tomar café",
    introTitle: "Aquí el café se prepara con curiosidad.",
    introText:
      "Espresso o filtrado, clásico o inesperado. En Barajas la técnica importa, pero la conversación también. Nuestro punto de partida siempre es el mismo: una buena taza.",
    craftLabel: "EL OFICIO",
    craftTitle: "Del grano a la taza, sin atajos.",
    craftText:
      "Seleccionamos cafés mexicanos y los preparamos con métodos que dejan hablar al origen. V60, Chemex, prensa francesa, sifón y más: cada extracción tiene su momento.",
    menuLabel: "EN LA BARRA",
    menuTitle: "Lo que se antoja hoy.",
    menuNote:
      "Selección ilustrativa para el concepto. El menú final se confirma con Café Barajas.",
    menuItems: [
      ["Espresso", "Corto, intenso, directo."],
      ["Capuchino", "Textura suave y espresso al centro."],
      ["V60", "Claridad y detalle en cada origen."],
      ["Chemex", "Limpio, aromático y para tomar sin prisa."],
      ["Cold brew", "Refrescante, largo y fácil de querer."],
      ["Chai / tisanas", "Una pausa sin café, pero con intención."],
    ],
    storyLabel: "LA CASA",
    storyTitle: "Madera, ladrillo, música y café.",
    storyText:
      "Barajas se siente vivido: cálido, casual y ligeramente rebelde. Una cafetería de barrio donde el café de especialidad no necesita ponerse serio para ser bueno.",
    quote: "Menos pose. Más café.",
    visitLabel: "ROMA NORTE",
    visitTitle: "Haz una pausa en Monterrey.",
    address: "Av. Monterrey 225, Roma Norte, Cuauhtémoc, CDMX",
    maps: "Abrir en Google Maps",
    instagram: "Ver Instagram",
    footer: "Café Barajas · Roma Norte · CDMX",
    lang: "EN",
  },

  en: {
    bannerTitle: "Exclusive digital concept for Café Barajas",
    bannerCredit: "Prepared by Daniela Burgos",
    nav: {
      story: "Our place",
      coffee: "Coffee",
      menu: "Menu",
      visit: "Visit",
    },
    eyebrow: "Roma Norte · Mexico City",
    heroTitleA: "Coffee with",
    heroTitleB: "character.",
    heroText:
      "Mexican beans, thoughtful brewing methods, and a place made to slow down. No pretension. Just craft.",
    heroCta: "Get directions",
    heroSecondary: "Explore the coffee",
    badge: "Specialty coffee · Mexico",
    introKicker: "One bar, many ways to drink coffee",
    introTitle: "Coffee made with curiosity.",
    introText:
      "Espresso or filter, classic or unexpected. At Barajas, technique matters — and so does conversation. It always starts with one thing: a great cup.",
    craftLabel: "THE CRAFT",
    craftTitle: "From bean to cup, no shortcuts.",
    craftText:
      "We work with Mexican coffees and brewing methods that let each origin speak. V60, Chemex, French press, siphon and more — every extraction has its moment.",
    menuLabel: "AT THE BAR",
    menuTitle: "What are you craving today?",
    menuNote:
      "Illustrative selection for this concept. Final menu to be confirmed with Café Barajas.",
    menuItems: [
      ["Espresso", "Short, intense, direct."],
      ["Cappuccino", "Silky texture with espresso at the center."],
      ["V60", "Clarity and detail from every origin."],
      ["Chemex", "Clean, aromatic, made for slowing down."],
      ["Cold brew", "Refreshing, smooth, easy to love."],
      ["Chai / tea", "A coffee-free pause with intention."],
    ],
    storyLabel: "OUR PLACE",
    storyTitle: "Wood, brick, music and coffee.",
    storyText:
      "Barajas feels lived-in: warm, casual and a little rebellious. A neighborhood coffee shop where specialty coffee does not have to feel serious to be good.",
    quote: "Less posing. More coffee.",
    visitLabel: "ROMA NORTE",
    visitTitle: "Take a pause on Monterrey.",
    address: "Av. Monterrey 225, Roma Norte, Cuauhtémoc, Mexico City",
    maps: "Open in Google Maps",
    instagram: "View Instagram",
    footer: "Café Barajas · Roma Norte · Mexico City",
    lang: "ES",
  },
} as const;

export default function CafeBarajasSite() {
  const [language, setLanguage] = useState<"es" | "en">("es");
  const t = copy[language];

  return (
    <main>
      <div
        style={{
          background: "#F8F2E8",
          borderBottom: "1px solid rgba(32, 21, 15, 0.12)",
          color: "#4B3621",
          padding: "10px 24px",
          textAlign: "center",
          fontSize: "0.78rem",
          letterSpacing: "0.05em",
          lineHeight: 1.5,
        }}
      >
        <strong>{t.bannerTitle}</strong>
        <span
          style={{
            opacity: 0.62,
            marginLeft: "8px",
          }}
        >
          · {t.bannerCredit}
        </span>
      </div>

      <header className="siteHeader">
        <a
          className="wordmark"
          href="#top"
          aria-label="Café Barajas inicio"
        >
          <span className="wordmarkCafe">CAFÉ</span>
          <span className="wordmarkName">Barajas</span>
        </a>

        <nav className="navLinks" aria-label="Principal">
          <a href="#casa">{t.nav.story}</a>
          <a href="#cafe">{t.nav.coffee}</a>
          <a href="#menu">{t.nav.menu}</a>
          <a href="#visitanos">{t.nav.visit}</a>
        </nav>

        <button
          className="languageButton"
          onClick={() =>
            setLanguage(language === "es" ? "en" : "es")
          }
        >
          {t.lang}
        </button>
      </header>

      <section id="top" className="hero sectionPad">
        <div className="heroCopy">
          <p className="eyebrow">{t.eyebrow}</p>

          <h1>
            {t.heroTitleA}
            <br />
            <em>{t.heroTitleB}</em>
          </h1>

          <p className="heroText">{t.heroText}</p>

          <div className="heroActions">
            <a
              className="button primary"
              href={mapsUrl}
              target="_blank"
              rel="noreferrer"
            >
              {t.heroCta} <span>↗</span>
            </a>

            <a className="textLink" href="#cafe">
              {t.heroSecondary} ↓
            </a>
          </div>
        </div>

        <div className="heroVisual" aria-hidden="true">
          <div className="coffeeStamp">B</div>
          <div className="heroCard cardOne">V60</div>
          <div className="heroCard cardTwo">CHEMEX</div>
          <div className="heroCard cardThree">ESPRESSO</div>
          <span className="visualBadge">{t.badge}</span>
        </div>
      </section>

      <section className="intro sectionPad">
        <p className="sectionKicker">{t.introKicker}</p>

        <div className="introGrid">
          <h2>{t.introTitle}</h2>
          <p>{t.introText}</p>
        </div>
      </section>

      <section
        id="cafe"
        className="craft sectionPad darkSection"
      >
        <div>
          <p className="sectionLabel">{t.craftLabel}</p>
          <h2>{t.craftTitle}</h2>
        </div>

        <div className="craftRight">
          <p>{t.craftText}</p>

          <div
            className="methodRail"
            aria-label="Métodos de extracción"
          >
            <span>V60</span>
            <span>CHEMEX</span>
            <span>PRENSA</span>
            <span>SIFÓN</span>
            <span>KALITA</span>
          </div>
        </div>
      </section>

      <section id="menu" className="menu sectionPad">
        <div className="menuHeading">
          <p className="sectionLabel">{t.menuLabel}</p>
          <h2>{t.menuTitle}</h2>
          <p className="menuNote">{t.menuNote}</p>
        </div>

        <div className="menuGrid">
          {t.menuItems.map(([name, desc], index) => (
            <article className="menuItem" key={name}>
              <span className="menuNumber">
                0{index + 1}
              </span>

              <div>
                <h3>{name}</h3>
                <p>{desc}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section id="casa" className="story sectionPad">
        <div className="storyArt" aria-hidden="true">
          <div className="brick brickA" />
          <div className="brick brickB" />
          <div className="brick brickC" />

          <div className="storyMark">
            BAR
            <br />
            AJAS
          </div>
        </div>

        <div className="storyCopy">
          <p className="sectionLabel">{t.storyLabel}</p>
          <h2>{t.storyTitle}</h2>
          <p>{t.storyText}</p>
          <blockquote>{t.quote}</blockquote>
        </div>
      </section>

      <section
        id="visitanos"
        className="visit sectionPad darkSection"
      >
        <div>
          <p className="sectionLabel">{t.visitLabel}</p>
          <h2>{t.visitTitle}</h2>
        </div>

        <div className="visitDetails">
          <p>{t.address}</p>

          <div className="visitActions">
            <a
              href={mapsUrl}
              target="_blank"
              rel="noreferrer"
            >
              {t.maps} ↗
            </a>

            <a
              href={instagramUrl}
              target="_blank"
              rel="noreferrer"
            >
              {t.instagram} ↗
            </a>
          </div>
        </div>
      </section>

      <footer>
        <a
          className="wordmark footerWordmark"
          href="#top"
        >
          <span className="wordmarkCafe">CAFÉ</span>
          <span className="wordmarkName">Barajas</span>
        </a>

        <p>{t.footer}</p>
        <p>Concept website · 2026</p>
      </footer>
    </main>
  );
}