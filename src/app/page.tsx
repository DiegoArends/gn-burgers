"use client";

import { useState, useEffect } from "react";

/* ─── DATA ─────────────────────────────────────── */
const MENU = [
  {
    id: 1,
    name: "GN Smash Clásica",
    description:
      "Doble carne smash, queso americano, cebolla caramelizada, pepinillos y salsa secreta GN.",
    price: "$8.99",
    tag: "FAVORITA",
    tagColor: "#f7ca39",
    tagTextColor: "#000",
    image: "/assets/burger_1.png",
    calories: "680 kcal",
  },
  {
    id: 2,
    name: "GN Crispy Chicken",
    description:
      "Pechuga crocante, jalapeños encurtidos, coleslaw y mayonesa picante sobre pan brioche.",
    price: "$9.49",
    tag: "NUEVA",
    tagColor: "#9b51e0",
    tagTextColor: "#fff",
    image: "/assets/burger_2.png",
    calories: "720 kcal",
  },
  {
    id: 3,
    name: "GN Green Power",
    description:
      "Portobello a la parrilla, pimientos asados, aguacate, rúcula y aioli de trufa. 100% veggie.",
    price: "$8.49",
    tag: "VEGGIE",
    tagColor: "#22c55e",
    tagTextColor: "#000",
    image: "/assets/burger_3.png",
    calories: "530 kcal",
  },
];

const EXTRAS = [
  { icon: "🍟", name: "Papas GN", desc: "Crujientes con sal de mar y especias", price: "$2.99" },
  { icon: "🧃", name: "Bebida", desc: "Refresco, agua o jugo natural", price: "$1.99" },
  { icon: "🍦", name: "Postre", desc: "Helado de vainilla con topping", price: "$2.49" },
];

const VALUES = [
  {
    icon: "🔥",
    title: "SMASH TECH",
    desc: "Técnica de aplastado en plancha caliente para máxima costra y sabor.",
  },
  {
    icon: "🌿",
    title: "INGREDIENTES FRESCOS",
    desc: "Seleccionados sin conservantes artificiales. Del proveedor a tu mesa.",
  },
  {
    icon: "🎮",
    title: "GN STYLE",
    desc: "La identidad visual y el espíritu de Gaston Networks en cada bite.",
  },
];

/* ─── WHATSAPP ORDER ────────────────────────────── */
const WHATSAPP_NUMBER = "584125731095";

function sendWhatsAppOrder(lines: string[]) {
  const body = lines.join("%0A"); // %0A = newline in URL
  window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${body}`, "_blank");
}

function orderBurger(item: (typeof MENU)[number]) {
  sendWhatsAppOrder([
    "🍔 *NUEVO PEDIDO — GN BURGERS*",
    "",
    `*Burger:* ${item.name}`,
    `*Precio:* ${item.price}`,
    `*Calorías:* ${item.calories}`,
    "",
    "📍 Por favor confírmame disponibilidad y tiempo de entrega. ¡Gracias!",
  ]);
}

function orderCombo(burgerName?: string) {
  const burgerLine = burgerName ? `*Burger elegida:* ${burgerName}` : "*Burger:* a elegir";
  sendWhatsAppOrder([
    "🍔 *NUEVO PEDIDO — GN BURGERS*",
    "",
    "*COMBO ESPECIAL* — $12.99",
    burgerLine,
    "*Incluye:* Papas GN + Bebida",
    "",
    "📍 Por favor confírmame disponibilidad y tiempo de entrega. ¡Gracias!",
  ]);
}

/* ─── COMPONENT ─────────────────────────────────── */
export default function Home() {
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("inicio");
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setActiveSection(id);
    setMobileOpen(false);
  };

  const NAV_ITEMS = [
    { label: "INICIO", id: "inicio" },
    { label: "MENÚ", id: "menu" },
    { label: "EXTRAS", id: "extras" },
    { label: "NOSOTROS", id: "nosotros" },
  ];

  return (
    <div className="burg-root">

      {/* ═══════════ NAVBAR ═══════════ */}
      <header className={`burg-nav${scrolled ? " burg-nav--scrolled" : ""}`}>
        <div className="burg-nav__inner">

          {/* Brand */}
          <div className="burg-nav__brand">
            <img src="/assets/logo.png" alt="Gaston Networks" className="burg-nav__logo" />
            <span className="burg-nav__brand-text">
              GN <span className="burg-nav__brand-accent">BURGERS</span>
            </span>
          </div>

          {/* Desktop links */}
          <nav className="burg-nav__links">
            {NAV_ITEMS.map((item) => (
              <button
                key={item.id}
                id={`nav-${item.id}`}
                onClick={() => scrollTo(item.id)}
                className={`burg-nav__link${activeSection === item.id ? " burg-nav__link--active" : ""}`}
              >
                {item.label}
              </button>
            ))}
          </nav>

          {/* Actions */}
          <div className="burg-nav__actions">
            <button
              id="nav-cta-menu"
              className="burg-btn burg-btn--yellow"
              onClick={() => scrollTo("menu")}
            >
              VER MENÚ
            </button>
            <button
              id="nav-mobile-toggle"
              className="burg-nav__burger-btn"
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label="Menú"
            >
              <span /><span /><span />
            </button>
          </div>
        </div>

        {/* Mobile dropdown */}
        {mobileOpen && (
          <div className="burg-nav__mobile">
            {NAV_ITEMS.map((item) => (
              <button
                key={item.id}
                onClick={() => scrollTo(item.id)}
                className="burg-nav__mobile-link"
              >
                {item.label}
              </button>
            ))}
          </div>
        )}
      </header>

      {/* ═══════════ HERO ═══════════ */}
      <section id="inicio" className="burg-hero">
        {/* Fondo animado GN */}
        <video
          autoPlay
          loop
          muted
          playsInline
          className="burg-hero__bg-video"
          src="/assets/sinletras.mp4"
        />
        <div className="burg-hero__overlay" />

        {/* Content */}
        <div className="burg-hero__content">
          <h1 className="burg-hero__title">
            GN<br />
            <span className="burg-hero__title-accent">BURGERS</span><br />

          </h1>

          <p className="burg-hero__subtitle">
            Smash burgers artesanales con la identidad de la Masters League.
            Sabor épico, calidad sin concesiones.
          </p>

          <div className="burg-hero__ctas">
            <button
              id="hero-cta-menu"
              className="burg-btn burg-btn--yellow burg-btn--lg"
              onClick={() => scrollTo("menu")}
            >
              🍔 VER MENÚ COMPLETO
            </button>
            <button
              id="hero-cta-about"
              className="burg-btn burg-btn--outline burg-btn--lg"
              onClick={() => scrollTo("nosotros")}
            >
              NUESTRA HISTORIA
            </button>
          </div>

          <div className="burg-hero__stats">
            <div className="burg-hero__stat">
              <span className="burg-hero__stat-num">100%</span>
              <span className="burg-hero__stat-label">ARTESANAL</span>
            </div>
            <div className="burg-hero__stat-divider" />
            <div className="burg-hero__stat">
              <span className="burg-hero__stat-num">3</span>
              <span className="burg-hero__stat-label">SABORES</span>
            </div>
            <div className="burg-hero__stat-divider" />
            <div className="burg-hero__stat">
              <span className="burg-hero__stat-num">⚡</span>
              <span className="burg-hero__stat-label">SMASH STYLE</span>
            </div>
          </div>
        </div>

        {/* Hero image */}
        <div className="burg-hero__image-wrap">
          <img src="/assets/burger_hero.png" alt="GN Smash Burger" className="burg-hero__image" />
          <div className="burg-hero__image-glow" />
        </div>

        {/* Scroll hint */}
        <button className="burg-hero__scroll" onClick={() => scrollTo("menu")} aria-label="Bajar al menú">
          <span>DESLIZA</span>
          <div className="burg-hero__scroll-arrow">↓</div>
        </button>
      </section>

      {/* ═══════════ MENÚ ═══════════ */}
      <section id="menu" className="burg-section burg-section--dark">
        <div className="burg-container">
          <div className="burg-section__header">
            <span className="burg-section__tag">NUESTRO MENÚ</span>
            <h2 className="burg-section__title">
              ELIGE TU <span className="burg-text-yellow">BURGER</span>
            </h2>
            <p className="burg-section__desc">
              Cada burger está hecha con ingredientes frescos seleccionados y
              la técnica smash que nos distingue.
            </p>
          </div>

          <div className="burg-menu-grid">
            {MENU.map((item, idx) => (
              <article
                key={item.id}
                id={`menu-item-${item.id}`}
                className="burg-card"
                style={{ animationDelay: `${idx * 0.15}s` }}
              >
                <div className="burg-card__img-wrap">
                  <img src={item.image} alt={item.name} className="burg-card__img" />
                  <span
                    className="burg-card__tag"
                    style={{ background: item.tagColor, color: item.tagTextColor }}
                  >
                    {item.tag}
                  </span>
                </div>
                <div className="burg-card__body">
                  <h3 className="burg-card__name">{item.name}</h3>
                  <p className="burg-card__desc">{item.description}</p>
                  <div className="burg-card__footer">
                    <div>
                      <span className="burg-card__price">{item.price}</span>
                      <span className="burg-card__calories">{item.calories}</span>
                    </div>
                    <button
                      id={`btn-order-${item.id}`}
                      className="burg-btn burg-btn--purple burg-btn--sm"
                      onClick={() => orderBurger(item)}
                    >
                      PEDIR →
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════ COMBO BANNER ═══════════ */}
      <section id="combo" className="burg-combo">
        <div className="burg-container burg-combo__inner">
          <div className="burg-combo__text">
            <span className="burg-section__tag">OFERTA ESPECIAL</span>
            <h2 className="burg-combo__title">
              ARMA TU <span className="burg-text-yellow">COMBO</span>
            </h2>
            <p className="burg-combo__desc">
              Burger + Papas GN + Bebida por solo{" "}
              <strong className="burg-text-yellow">$12.99</strong>.
              Ahorrá más de $3 en cada combo.
            </p>
            <button id="btn-combo" className="burg-btn burg-btn--yellow burg-btn--lg" onClick={() => orderCombo()}>
              PEDIR COMBO
            </button>
          </div>
          <div className="burg-combo__image-wrap">
            <img src="/assets/burger_combo.png" alt="Combo GN Burgers" className="burg-combo__image" />
            <div className="burg-combo__image-glow" />
          </div>
        </div>
      </section>

      {/* ═══════════ EXTRAS ═══════════ */}
      <section id="extras" className="burg-section burg-section--dark">
        <div className="burg-container">
          <div className="burg-section__header">
            <span className="burg-section__tag">COMPLEMENTOS</span>
            <h2 className="burg-section__title">
              EXTRAS <span className="burg-text-yellow">PARA TU PEDIDO</span>
            </h2>
          </div>
          <div className="burg-extras-grid">
            {EXTRAS.map((ex) => (
              <div key={ex.name} id={`extra-${ex.name.toLowerCase().replace(/\s/g, "-")}`} className="burg-extra-card">
                <span className="burg-extra-card__icon">{ex.icon}</span>
                <h3 className="burg-extra-card__name">{ex.name}</h3>
                <p className="burg-extra-card__desc">{ex.desc}</p>
                <span className="burg-extra-card__price">{ex.price}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════ NOSOTROS ═══════════ */}
      <section id="nosotros" className="burg-section burg-about">
        <div className="burg-container burg-about__inner">
          <div className="burg-about__text">
            <span className="burg-section__tag">NUESTRA HISTORIA</span>
            <h2 className="burg-section__title">
              NACIDA EN <span className="burg-text-yellow">LA MASTERS</span>
            </h2>
            <p className="burg-about__desc">
              GN Burgers nació de la misma pasión que impulsa a Gaston Networks:
              hacer las cosas con calidad, estilo y sin medias tintas.
            </p>
            <p className="burg-about__desc">
              Cada smash burger es un homenaje a la comunidad de la Masters League —
              hecha a fuego, con ingredientes frescos y la técnica que solo los que saben, saben.
            </p>
            <div className="burg-about__values">
              {VALUES.map((v) => (
                <div key={v.title} className="burg-value">
                  <span className="burg-value__icon">{v.icon}</span>
                  <div>
                    <h4 className="burg-value__title">{v.title}</h4>
                    <p className="burg-value__desc">{v.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="burg-about__image-wrap">
            <img src="/assets/burger_1.png" alt="GN Smash Burger" className="burg-about__image" />
            <div className="burg-about__badge">
              <span className="burg-about__badge-num">★★★★★</span>
              <span className="burg-about__badge-text">LA COMUNIDAD HABLA</span>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════ FOOTER ═══════════ */}
      <footer className="burg-footer">
        <div className="burg-container burg-footer__inner">
          <div className="burg-footer__brand">
            <img src="/assets/logo.png" alt="GN" className="burg-footer__logo" />
            <span className="burg-footer__brand-name">GN BURGERS</span>
          </div>
          <p className="burg-footer__copy">
            © {new Date().getFullYear()} GASTON NETWORKS. TODOS LOS DERECHOS RESERVADOS.
          </p>
          <a href="https://gastonnetworks.com" className="burg-footer__back">
            ← VOLVER A GN
          </a>
        </div>
      </footer>

    </div>
  );
}
