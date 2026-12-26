/*
  STYLE REMINDER — V6 Brewski Timber House.
  Warm timber hospitality for Majestic: deep walnut, honey wood, golden-wood light,
  framed editorial photography, offset layouts, and tactile motion.
  Keep the graphic language confident and material rather than flat brown.
*/
import { useEffect, useState } from "react";
import {
  ArrowDownRight,
  ArrowRight,
  ArrowUpRight,
  CalendarDays,
  Check,
  ChevronDown,
  Clock3,
  Footprints,
  Instagram,
  MapPin,
  Menu,
  PersonStanding,
  TrainFront,
  X,
} from "lucide-react";
import { toast } from "sonner";

import {
  CORPORATE_SHEET_WEBHOOK_URL,
  GOOGLE_MAPS_DIRECTIONS_URL,
  INSTAGRAM_URL,
  NORMAL_BOOKING_URL,
} from "../config/links";
import { submitCorporateBookingToSheet } from "../lib/corporateBooking";

const asset = (name: string) => `${import.meta.env.BASE_URL}images/${name}`;

const assets = {
  mark: asset("v6-mark.png"),
  hero: asset("hero-timber-house.jpg"),
  story: asset("story-timber-brass.jpg"),
  kitchen: asset("kitchen-tandoori-table.jpg"),
  corporate: asset("corporate-group-dining.jpg"),
};

const beers = [
  {
    number: "01",
    style: "German Pilsner",
    name: "Majestic Pils",
    abv: "4.8%",
    ibu: "16",
    note: "Bright, floral, and clean with a crisp finish that keeps the conversation moving.",
    color: "#dfa042",
  },
  {
    number: "02",
    style: "Japanese Lager",
    name: "Midnight Express",
    abv: "5.2%",
    ibu: "18",
    note: "Delicate rice sweetness, noble hops, and a dry, impossibly refreshing finish.",
    color: "#e8c27a",
  },
  {
    number: "03",
    style: "West Coast IPA",
    name: "Tropic Thunder",
    abv: "6.5%",
    ibu: "60",
    note: "Pine, grapefruit, and a soft tropical lift for the ones who like their pints loud.",
    color: "#c77a2e",
  },
  {
    number: "04",
    style: "Oatmeal Stout",
    name: "Velvet Night",
    abv: "5.6%",
    ibu: "28",
    note: "Roasted coffee, dark chocolate, and a satin-smooth body made for slow evenings.",
    color: "#54301a",
  },
];

const navItems = [
  ["Home", "home"],
  ["Menu", "menu"],
  ["Gallery", "gallery"],
  ["Corporate", "corporate"],
  ["About us", "about-us"],
  ["Visit", "visit"],
] as const;

const homeSectionIds = new Set(["story", "on-tap", "kitchen"]);
const pageIds = ["menu", "gallery", "corporate", "about-us", "visit"] as const;

const galleryItems = [
  {
    label: "The brewhouse",
    title: "Copper, brass & eight on tap",
    image: asset("gallery-brewhouse-taps.jpg"),
    alt: "Eight illuminated V6 Brewski craft beer taps on a copper bridge with three freshly poured pints and twin copper brewing kettles behind glass",
  },
  {
    label: "The pour",
    title: "Cold, bright, precise",
    image: asset("gallery-pour-pints.jpg"),
    alt: "Three chilled V6 Beer Brevvski craft beer glasses with creamy foam lined up before the gleaming copper tap tower",
  },
  {
    label: "The kitchen",
    title: "Plates for the middle",
    image: asset("gallery-kitchen-bajji.jpg"),
    alt: "Crispy bias-sliced stuffed green mirchi bajji on banana leaf with tempered coconut and spiced tomato chutneys on warm teak",
  },
  {
    label: "The bar",
    title: "Stay for another",
    image: asset("gallery-bar-stools.jpg"),
    alt: "Cognac leather and brass barstools curving along V6 Brewski's glowing amber fluted-timber bar counter",
  },
  {
    label: "The room",
    title: "Light over timber",
    image: asset("gallery-room-mural.jpg"),
    alt: "Warm slatted timber ceiling, glowing woven rattan pendant lamps, walnut dining tables, and hand-painted heritage brewing mural",
  },
  {
    label: "Small plates",
    title: "Pepper, leaf & crisp",
    image: asset("gallery-pepper-bites.jpg"),
    alt: "Charred black-pepper South Indian spiced bites with crisp fried curry leaves and papad shards on banana leaf",
  },
  {
    label: "From the fire",
    title: "Smoky & spiced",
    image: asset("gallery-paneer-tikka.jpg"),
    alt: "Tawa-seared crimson masala paneer tikka steaks on banana leaf with spiced red onion rings and lime",
  },
  {
    label: "Coastal grill",
    title: "Masala seared",
    image: asset("gallery-masala-pomfret.jpg"),
    alt: "Whole charred coastal masala tandoori pomfret served on banana leaf with emerald mint chutney and red onion rings",
  },
] as const;

const menuHighlights = [
  {
    label: "Small plates",
    description: "Charred, crisp, made for sharing",
    image: asset("menu-small-plates.jpg"),
    alt: "Charred glazed tandoori chicken wings served on banana leaf with spiced onion rings and lime",
  },
  {
    label: "Mains",
    description: "Bengaluru comfort with a brewery appetite",
    image: asset("menu-mains.jpg"),
    alt: "Coastal Karnataka masala-seared kingfish steaks on banana leaf with red onion rings, lime, and walnut pepper mills",
  },
  {
    label: "Something sweet",
    description: "Dark chocolate, malt, and one last pour",
    image: asset("menu-dessert.jpg"),
    alt: "Dark chocolate salted-caramel mousse torte with whipped cream quenelle and chocolate curl on warm mahogany wood",
  },
] as const;

const aboutGalleryItems = [
  {
    label: "The brewhouse",
    title: "Small batches, brewed on site",
    image: asset("about-brewhouse-line.jpg"),
    alt: "V6 Brewski glowing amber timber bar, brass footrail, leather barstools, craft taps, and copper brewing kettles",
  },
  {
    label: "The kitchen",
    title: "Made for the middle of the table",
    image: asset("about-kitchen-craft.jpg"),
    alt: "Charred tandoori malai broccoli with emerald mint chutney, spiced onion coil, and walnut pepper mills on dark stoneware",
  },
] as const;

function Wordmark({ compact = false }: { compact?: boolean }) {
  return (
    <div className={`wordmark ${compact ? "wordmark--compact" : ""}`}>
      <img src={assets.mark} alt="" className="wordmark__mark" />
      <div>
        <div className="wordmark__name">V6 Brewski</div>
        <div className="wordmark__sub">Majestic Bengaluru</div>
      </div>
    </div>
  );
}

export default function Home() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [corporateBookingOpen, setCorporateBookingOpen] = useState(false);
  const [activeBeer, setActiveBeer] = useState(0);
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [path, setPath] = useState(() => window.location.pathname || "/");

  const todayIso = new Date().toISOString().split("T")[0];

  const normalizedPath = path.replace(/\/+$/, "") || "/";
  const knownPaths = new Set(["/", ...pageIds.map((id) => "/" + id)]);
  const currentPath = knownPaths.has(normalizedPath) ? normalizedPath : "/";

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onPopState = () => setPath(window.location.pathname || "/");
    window.addEventListener("popstate", onPopState);
    return () => window.removeEventListener("popstate", onPopState);
  }, []);

  useEffect(() => {
    if (["/story", "/on-tap", "/kitchen"].includes(normalizedPath)) {
      window.history.replaceState({}, "", "/");
      setPath("/");
      return;
    }
    window.scrollTo({ top: 0, behavior: "auto" });
  }, [currentPath, normalizedPath]);

  useEffect(() => {
    const revealItems = Array.from(document.querySelectorAll<HTMLElement>("[data-reveal]"));
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (reduceMotion || !("IntersectionObserver" in window)) {
      revealItems.forEach((item) => item.classList.add("is-visible"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.14, rootMargin: "0px 0px -8% 0px" },
    );

    revealItems.forEach((item) => observer.observe(item));
    return () => observer.disconnect();
  }, [currentPath]);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      if (corporateBookingOpen) setCorporateBookingOpen(false);
      if (menuOpen) setMenuOpen(false);
    };

    const previousOverflow = document.body.style.overflow;
    if (corporateBookingOpen || menuOpen) document.body.style.overflow = "hidden";
    document.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [corporateBookingOpen, menuOpen]);

  const navigate = (nextPath: string) => {
    if (window.location.pathname !== nextPath) {
      window.history.pushState({}, "", nextPath);
    } else if (nextPath === "/") {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
    setPath(nextPath);
    setMenuOpen(false);
  };

  const navigateToSection = (id: string) => {
    if (id === "home") {
      navigate("/");
      return;
    }

    if (!homeSectionIds.has(id)) {
      navigate("/" + id);
      return;
    }

    const scrollToSection = () => {
      document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
    };

    if (currentPath !== "/") {
      if (window.location.pathname !== "/") {
        window.history.pushState({}, "", "/");
      }
      setPath("/");
      setMenuOpen(false);
      window.setTimeout(scrollToSection, 80);
      return;
    }

    setMenuOpen(false);
    scrollToSection();
  };

  const openCorporateBooking = () => {
    setCorporateBookingOpen(true);
    setMenuOpen(false);
    setSubmitted(false);
    setSubmitError(null);
  };

  const submitCorporateBooking = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (submitting) return;

    const form = event.currentTarget;
    const formData = new FormData(form);
    const payload = {
      name: String(formData.get("name") ?? "").trim(),
      company: String(formData.get("company") ?? "").trim(),
      email: String(formData.get("email") ?? "").trim(),
      phone: String(formData.get("phone") ?? "").trim(),
      date: String(formData.get("date") ?? "").trim(),
      guests: String(formData.get("guests") ?? "").trim(),
      occasion: String(formData.get("occasion") ?? "").trim(),
      notes: String(formData.get("notes") ?? "").trim(),
    };

    setSubmitting(true);
    setSubmitError(null);

    try {
      await submitCorporateBookingToSheet(payload);
      form.reset();
      setSubmitted(true);
      toast.success("Corporate booking saved", {
        description: "Your group enquiry has been logged for the V6 Brewski events team.",
      });
    } catch (error) {
      const message =
        error instanceof Error
          ? error.message
          : "Could not save your enquiry right now. Please try again.";
      setSubmitError(message);
      toast.error("Could not save corporate enquiry", {
        description: message,
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="site-shell">
      <a className="skip-link" href="#main-content">Skip to content</a>
      <div className="grain" aria-hidden="true" />

      <header className={`site-nav ${scrolled ? "site-nav--scrolled" : ""}`}>
        <button type="button" className="nav-brand" onClick={() => navigate("/")} aria-label="Back to top">
          <Wordmark />
        </button>
        <nav className="desktop-nav" aria-label="Primary navigation">
          {navItems.map(([label, id]) => (
            <button
              type="button"
              key={id}
              className={id === "home" ? (currentPath === "/" ? "is-active" : "") : (!homeSectionIds.has(id) && currentPath === "/" + id ? "is-active" : "")}
              onClick={() => navigateToSection(id)}
            >
              {label}
            </button>
          ))}
        </nav>
        <button type="button" className="nav-location" onClick={() => navigate("/visit")} aria-label="Visit V6 Brewski in Majestic Bengaluru">
          <MapPin size={14} strokeWidth={1.8} /><span>Majestic Bengaluru</span>
        </button>
        <a
          className="nav-book"
          href={NORMAL_BOOKING_URL}
          target="_blank"
          rel="noopener noreferrer"
        >
          Book a table <ArrowUpRight size={15} strokeWidth={1.8} />
        </a>
        <button
          type="button"
          className="menu-trigger"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((value) => !value)}
        >
          {menuOpen ? <X size={21} /> : <Menu size={21} />}
        </button>
      </header>

      {menuOpen && (
        <div className="mobile-menu" role="dialog" aria-modal="true" aria-label="Mobile navigation">
          <div className="mobile-menu__top"><Wordmark compact /><span>Navigation</span></div>
          <div className="mobile-menu__links">
            {navItems.map(([label, id]) => (
              <button
                type="button"
                key={id}
                className={id === "home" ? (currentPath === "/" ? "is-active" : "") : (!homeSectionIds.has(id) && currentPath === "/" + id ? "is-active" : "")}
                onClick={() => navigateToSection(id)}
              >
                {label}<ArrowUpRight size={20} />
              </button>
            ))}
          </div>
          <div className="mobile-menu__footer">
            <p>Fresh off the brass.<br />Five minutes from the station.</p>
            <a
              className="button button--amber"
              href={NORMAL_BOOKING_URL}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMenuOpen(false)}
            >
              Reserve a table <ArrowRight size={16} />
            </a>
          </div>
        </div>
      )}

      <main id="main-content">
        {currentPath === "/" && (
          <>
        <section id="top" className="hero-section">
          <div className="hero-image" style={{ backgroundImage: `url(${assets.hero})` }} />
          <div className="hero-overlay" />
          <div className="hero-beam" />
          <div className="hero-content page-pad">
            <div className="eyebrow eyebrow--light"><span className="eyebrow__line" />Craft beer and kitchen</div>
            <h1 className="hero-title">Brewed for the <em>city in motion.</em></h1>
            <p className="hero-dek">Craft beer, a proper kitchen, and late evenings in the heart of Majestic.</p>
            <div className="hero-actions">
              <button type="button" className="button button--amber" onClick={() => navigateToSection("on-tap")}>See what is pouring <ArrowUpRight size={16} /></button>
              <a
                className="button button--ghost"
                href={NORMAL_BOOKING_URL}
                target="_blank"
                rel="noopener noreferrer"
              >
                Reserve a table <ArrowUpRight size={16} />
              </a>
            </div>
            <div className="hero-footnotes"><span>21+ only</span><span>Five minutes from the station</span><span>Fresh beer and good food</span></div>
          </div>
          <div className="hero-side-note"><span className="hero-side-note__dot" />Open today <strong>12 PM to 1 AM</strong></div>
          <button type="button" className="hero-scroll" onClick={() => navigateToSection("story")}><span>Scroll to explore</span><ArrowDownRight size={18} /></button>
        </section>

        <section className="visit-bar page-pad" aria-label="Plan your visit">
          <div className="visit-bar__item"><Clock3 size={17} strokeWidth={1.6} /><div><small>Open today</small><strong>12 PM to 1 AM</strong></div></div>
          <button type="button" className="visit-bar__item visit-bar__item--link" onClick={() => navigate("/visit")}><TrainFront size={17} strokeWidth={1.6} /><div><small>Find us</small><strong>Five minutes from Majestic</strong></div></button>
          <a
            className="visit-bar__action"
            href={NORMAL_BOOKING_URL}
            target="_blank"
            rel="noopener noreferrer"
          >
            <CalendarDays size={17} strokeWidth={1.6} /><span>Plan your table</span><ArrowUpRight size={16} />
          </a>
        </section>

        <div className="ticker" aria-label="Brewery highlights">
          <div className="ticker__track" aria-hidden="true">Craft <i>✦</i> Beer <i>✦</i> Food <i>✦</i> Good times <i>✦</i> Bengaluru <i>✦</i> Craft <i>✦</i> Beer <i>✦</i> Food <i>✦</i> Good times <i>✦</i> Bengaluru <i>✦</i></div>
        </div>

        <section id="story" className="story-section page-pad section-pad">
          <div className="section-kicker">The V6 Brewski story</div>
          <div className="route-trace route-trace--story" aria-hidden="true"><span>Majestic</span><i /><span>Arrival</span></div>
          <div className="story-grid">
            <div className="story-heading" data-reveal="fade-up"><h2>Brewed in the <span>middle</span><br /> of it.</h2><div className="story-stamp">Brewed<br />in the<br /><strong>heart</strong><br />of it.</div></div>
            <div className="story-photo-wrap"><div className="photo-index">The room</div><img src={assets.story} alt="Gleaming copper brewing kettles behind glass, brass craft beer taps, glowing amber timber bar, and woven rattan pendant lamps at V6 Brewski" className="story-photo" loading="lazy" decoding="async" /><div className="photo-caption">The light, timber, and brass that set the house tone.</div></div>
            <div className="story-copy"><p className="lead-copy">Majestic is where Bengaluru crosses paths. V6 Brewski is the pause between places, poured for the first cold sip after a long commute.</p><p>Our beers are brewed in small batches, on site, with a kitchen that keeps the table moving.</p><button type="button" className="text-link" onClick={() => navigate("/about-us")}>Read our story <ArrowUpRight size={15} /></button></div>
          </div>
        </section>

        <section id="on-tap" className="tap-section section-pad page-pad">
          <div className="tap-header" data-reveal="fade-up"><div><div className="section-kicker section-kicker--light">What is pouring</div><h2>Fresh off<br /><em>the brass.</em></h2></div><p className="tap-intro">Four house pours, brewed here and tuned for the city. Open a row for style, strength, and the best plate to pair with it.</p></div>
          <div className="route-trace route-trace--tap" aria-hidden="true"><span>Fresh pours</span><i /><span>Platform side</span></div>
          <div className="beer-list" role="list">
            {beers.map((beer, index) => {
              const isActive = index === activeBeer;
              return (
                <div className={`beer-row ${isActive ? "beer-row--active" : ""}`} key={beer.name} role="listitem" data-reveal="fade-up" style={{ "--reveal-delay": `${index * 75}ms` } as React.CSSProperties}>
                  <button type="button" className="beer-row__button" onClick={() => setActiveBeer(isActive ? -1 : index)} aria-expanded={isActive} aria-controls={`beer-detail-${index}`}>
                    <span className="beer-number">{beer.number}</span>
                    <span className="beer-meta"><small>{beer.style}</small><strong>{beer.name}</strong></span>
                    <span className="beer-stats"><small>ABV</small>{beer.abv}<i>·</i><small>IBU</small>{beer.ibu}</span>
                    <span className="beer-arrow"><ChevronDown size={18} /></span>
                  </button>
                  {isActive && <div className="beer-detail" id={`beer-detail-${index}`}><div className="beer-glass" style={{ "--beer-color": beer.color } as React.CSSProperties}><div className="beer-glass__foam" /><div className="beer-glass__liquid" /><div className="beer-glass__shine" /></div><div className="beer-detail__copy"><div className="detail-label">House pour · 330 ml</div><p>{beer.note}</p><div className="detail-pair"><span>Pairs with</span><strong>{index === 3 ? "Dark chocolate dessert" : index === 2 ? "Spiced wings & fries" : "Smoked starters"}</strong></div></div></div>}
                </div>
              );
            })}
          </div>
          <div className="tap-footer"><span>More pours rotate weekly</span><button type="button" className="text-link text-link--light" onClick={() => navigate("/menu")}>View the full tap list <ArrowUpRight size={15} /></button></div>
        </section>

        <section id="kitchen" className="kitchen-section section-pad">
          <div className="page-pad kitchen-grid"><div className="kitchen-copy" data-reveal="fade-up"><div className="section-kicker">The kitchen</div><h2>A table for<br /><em>the whole night.</em></h2><p>Big flavours, honest ingredients, and plates designed for the middle of the table. Bengaluru comfort with a brewery appetite.</p><button type="button" className="button button--dark" onClick={() => navigate("/menu")}>Open the menu <ArrowUpRight size={16} /></button></div><div className="kitchen-photo-wrap" data-reveal="scale-in" style={{ "--reveal-delay": "120ms" } as React.CSSProperties}><img src={assets.kitchen} alt="Flame-charred tandoori chicken platter with emerald mint chutney, spiced red onion rings, and fresh lime on honey mahogany wood" className="kitchen-photo" loading="lazy" decoding="async" /><div className="kitchen-note"><span>Tonight's table</span><strong>Smoke  spice<br />and a cold one.</strong></div></div></div>
        </section>
          </>
        )}

        {currentPath === "/menu" && (
        <section id="menu" className="menu-section section-pad page-pad standalone-section">
          <div className="menu-section__head" data-reveal="fade-up"><div><div className="section-kicker">The menu</div><h2>Good food.<br /><em>No ceremony.</em></h2></div><p>Shareable plates, smoky edges, and enough room on the table for another pint.</p></div>
          <div className="menu-highlights" role="list">
            {menuHighlights.map((item, index) => (
              <button
                type="button"
                className="menu-highlight"
                role="listitem"
                key={item.label}
                data-reveal="fade-up"
                style={{ "--reveal-delay": `${index * 60}ms` } as React.CSSProperties}
                onClick={() => navigate("/gallery")}
              >
                <span className="menu-highlight__index">0{index + 1}</span>
                <div className="menu-highlight__thumb">
                  <img src={item.image} alt={item.alt} loading="lazy" decoding="async" />
                </div>
                <div className="menu-highlight__copy">
                  <strong>{item.label}</strong>
                  <p>{item.description}</p>
                </div>
                <ArrowUpRight className="menu-highlight__arrow" size={17} />
              </button>
            ))}
          </div>
          <a
            className="button button--dark"
            href={GOOGLE_MAPS_DIRECTIONS_URL}
            target="_blank"
            rel="noopener noreferrer"
          >
            View the full menu <ArrowUpRight size={16} />
          </a>
        </section>
        )}

        {currentPath === "/gallery" && (
        <section id="gallery" className="gallery-section section-pad page-pad standalone-section">
          <div className="gallery-section__head" data-reveal="fade-up"><div><div className="section-kicker section-kicker--light">The gallery</div><h2>See the<br /><em>house glow.</em></h2></div><p>Woven light, warm pours, and a room built for lingering.</p></div>
          <div className="gallery-grid">
            {galleryItems.map((item, index) => (
              <figure className={`gallery-card gallery-card--${index + 1}`} key={item.label} data-reveal="scale-in" style={{ "--reveal-delay": `${index * 60}ms` } as React.CSSProperties}>
                <img src={item.image} alt={item.alt} loading={index === 0 ? "eager" : "lazy"} decoding="async" />
                <figcaption><span>{item.label}</span><strong>{item.title}</strong></figcaption>
              </figure>
            ))}
          </div>
        </section>
        )}

        {currentPath === "/corporate" && (
        <section id="corporate" className="corporate-section section-pad page-pad standalone-section">
          <div className="corporate-grid">
            <div className="corporate-copy" data-reveal="fade-up"><div className="section-kicker">Corporate tables</div><h2>Bring the<br /><em>whole room.</em></h2><p>Team dinners, offsites, launches, and the kind of meetings that deserve a better table. We make room for groups with good taste and a little time.</p><button type="button" className="button button--dark" onClick={openCorporateBooking}>Plan a group evening <ArrowUpRight size={16} /></button></div>
            <div className="corporate-card" data-reveal="scale-in"><img src={assets.corporate} alt="V6 Brewski private timber-slat dining lounge with walnut group tables, burgundy armchairs, woven rattan pendants, and heritage brewing mural" loading="lazy" decoding="async" /><div><span>Group dining / Majestic</span><strong>One table.<br />Many reasons.</strong></div></div>
          </div>
        </section>
        )}

        {currentPath === "/about-us" && (
        <section id="about-us" className="about-section section-pad page-pad standalone-section">
          <div className="about-section__head" data-reveal="fade-up"><div className="section-kicker section-kicker--light">About V6 Brewski</div><h2>Made here.<br /><em>For here.</em></h2></div>
          <div className="about-section__body"><p className="lead-copy">V6 Brewski is a Majestic microbrewery and kitchen built around the pause between places.</p><div><p>We brew in small batches, cook for the middle of the table, and leave enough space for the evening to become its own plan.</p><button type="button" className="text-link text-link--light" onClick={() => navigateToSection("on-tap")}>Our brewing notes <ArrowUpRight size={15} /></button></div></div>
          <div className="about-gallery">
            {aboutGalleryItems.map((item, index) => (
              <figure className="about-gallery__card" key={item.label} data-reveal="scale-in" style={{ "--reveal-delay": `${index * 90}ms` } as React.CSSProperties}>
                <img src={item.image} alt={item.alt} loading="lazy" decoding="async" />
                <figcaption><span>{item.label}</span><strong>{item.title}</strong></figcaption>
              </figure>
            ))}
          </div>
        </section>
        )}

        {currentPath === "/visit" && (
        <section id="visit" className="visit-section visit-section--journey section-pad page-pad standalone-section">
          <div className="journey-head" data-reveal>
            <div>
              <div className="section-kicker">Find us</div>
              <h2><span>Find us in</span><em>Majestic.</em></h2>
            </div>
            <p>Five minutes from Majestic station.<br />Stay for one round or the whole night.</p>
          </div>

          <div className="journey-grid" data-reveal="scale-in" style={{ "--reveal-delay": "120ms" } as React.CSSProperties}>
            <div className="journey-map" role="img" aria-label="Stylised route from Majestic station to V6 Brewski Brewery in Bengaluru">
              <div className="journey-map__wash" aria-hidden="true" />
              <div className="journey-map__grid" aria-hidden="true" />
              <div className="journey-map__topline"><span>Walk this way</span><strong><Footprints size={13} /> 05 min / on foot</strong></div>
              <div className="journey-map__north" aria-hidden="true"><span>N</span><ArrowUpRight size={13} /></div>
              <svg className="journey-map__route-svg" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
                <path className="journey-map__route-shadow" d="M11 67 C25 60 34 65 48 56 S73 39 91 42" />
                <path className="journey-map__route-dash" d="M11 67 C25 60 34 65 48 56 S73 39 91 42" />
              </svg>
              <div className="journey-map__traveller" aria-hidden="true"><span className="journey-map__traveller-halo" /><PersonStanding size={23} strokeWidth={1.8} /><span className="journey-map__traveller-label">You are here</span></div>
              <div className="journey-stop journey-stop--start"><span className="journey-stop__dot" /><span className="journey-stop__label">Majestic<br /><small>Station</small></span></div>
              <div className="journey-stop journey-stop--active"><span className="journey-stop__dot"><MapPin size={13} /></span><span className="journey-stop__label">V6 Brewski<br /><small>Five min walk</small></span></div>
              <div className="journey-stop journey-stop--end"><span className="journey-stop__dot" /><span className="journey-stop__label">Bengaluru<br /><small>City centre</small></span></div>
              <div className="journey-map__step journey-map__step--one"><span>01</span><strong>Station exit</strong></div>
              <div className="journey-map__step journey-map__step--two"><span>02</span><strong>Golden hour</strong></div>
              <div className="journey-map__route">Kempegowda Road / Majestic</div>
              <p className="journey-map__note">A short walk from the station.</p>
            </div>

            <aside className="journey-panel">
              <div className="journey-panel__kicker">Plan the night</div>
              <h3><span>Five minutes</span><span>from the station.</span></h3>
              <p>Short route. Long evening.</p>
              <div className="journey-facts">
                <div><span>Neighbourhood</span><strong>Majestic, Bengaluru</strong></div>
                <div><span>Format</span><strong>Microbrewery + kitchen</strong></div>
                <div><span>Hours</span><strong>Tuesday to Sunday / 12 PM to 1 AM</strong></div>
              </div>
              <div className="journey-actions">
                <a
                  className="button button--amber button--wide"
                  href={NORMAL_BOOKING_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Reserve a table <ArrowUpRight size={16} />
                </a>
                <a className="directions-link" href={GOOGLE_MAPS_DIRECTIONS_URL} target="_blank" rel="noopener noreferrer">Get directions <ArrowRight size={15} /></a>
              </div>
            </aside>
          </div>
        </section>
        )}

        <footer className="site-footer page-pad"><div className="footer-main"><Wordmark /><div className="footer-line">Brewed. Poured. Lived.<br /><em>Majestically.</em></div><div className="footer-social">{INSTAGRAM_URL ? <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer" aria-label="V6 Brewski Brewery on Instagram"><Instagram size={19} /></a> : <a href={NORMAL_BOOKING_URL} target="_blank" rel="noopener noreferrer" aria-label="Reserve a table at V6 Brewski Brewery"><CalendarDays size={19} /></a>}<a href="/visit" aria-label="Find V6 Brewski Brewery" onClick={(event) => { event.preventDefault(); navigate("/visit"); }}><MapPin size={19} /></a></div></div><div className="footer-bottom"><span>© 2026 V6 Brewski Brewery. All rights reserved.</span><span>21+ only  Drink responsibly</span><span>Majestic Bengaluru</span></div></footer>
      </main>

      {corporateBookingOpen && (
        <div className="booking-backdrop" role="presentation" onClick={() => setCorporateBookingOpen(false)}>
          <aside
            className="booking-panel"
            role="dialog"
            aria-modal="true"
            aria-labelledby="booking-title"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              type="button"
              className="booking-close"
              onClick={() => setCorporateBookingOpen(false)}
              aria-label="Close corporate booking"
            >
              <X size={20} />
            </button>

            {submitted ? (
              <div className="booking-success">
                <div className="success-mark"><Check size={22} /></div>
                <div className="section-kicker">Corporate enquiry logged</div>
                <h2 id="booking-title">Your table<br /><em>is on the sheet.</em></h2>
                <p>Your group booking details have been saved. Our Majestic events team will reach out shortly to lock in your setup.</p>
                <button type="button" className="button button--amber" onClick={() => setCorporateBookingOpen(false)}>Back to the site <ArrowRight size={16} /></button>
              </div>
            ) : (
              <>
                <div className="section-kicker">Corporate tables</div>
                <h2 id="booking-title">Book the<br /><em>whole room.</em></h2>
                <p className="booking-intro">Share your team size and preferred evening. Enquiries go straight to our corporate events sheet.</p>
                <form onSubmit={submitCorporateBooking}>
                  <div className="form-row">
                    <label htmlFor="corp-name">
                      Your name
                      <input id="corp-name" name="name" autoComplete="name" required placeholder="Full name" />
                    </label>
                    <label htmlFor="corp-company">
                      Company / Team
                      <input id="corp-company" name="company" autoComplete="organization" required placeholder="Company name" />
                    </label>
                  </div>
                  <div className="form-row">
                    <label htmlFor="corp-email">
                      Work email
                      <input id="corp-email" name="email" autoComplete="email" required type="email" placeholder="name@company.com" />
                    </label>
                    <label htmlFor="corp-phone">
                      Mobile number
                      <input id="corp-phone" name="phone" autoComplete="tel" required type="tel" placeholder="+91" />
                    </label>
                  </div>
                  <div className="form-row">
                    <label htmlFor="corp-date">
                      Preferred date
                      <input id="corp-date" name="date" required type="date" min={todayIso} />
                    </label>
                    <label htmlFor="corp-guests">
                      Group size
                      <select id="corp-guests" name="guests" defaultValue="10-20 guests">
                        <option value="10-20 guests">10–20 guests</option>
                        <option value="20-40 guests">20–40 guests</option>
                        <option value="40-75 guests">40–75 guests</option>
                        <option value="75+ guests">75+ guests</option>
                      </select>
                    </label>
                  </div>
                  <label htmlFor="corp-occasion">
                    Occasion
                    <select id="corp-occasion" name="occasion" defaultValue="Team dinner">
                      <option value="Team dinner">Team dinner</option>
                      <option value="Offsite">Offsite</option>
                      <option value="Product launch">Product launch</option>
                      <option value="Client hosting">Client hosting</option>
                      <option value="Private celebration">Private celebration</option>
                    </select>
                  </label>
                  <label htmlFor="corp-notes">
                    Notes (optional)
                    <textarea
                      id="corp-notes"
                      name="notes"
                      rows={2}
                      placeholder="Timing, seating preferences, dietary or AV notes"
                    />
                  </label>
                  {submitError && (
                    <p className="booking-error" role="alert">
                      {submitError}
                    </p>
                  )}
                  <button className="button button--amber button--wide" type="submit" disabled={submitting}>
                    {submitting ? "Saving enquiry..." : "Submit corporate enquiry"} <ArrowUpRight size={16} />
                  </button>
                </form>
                <p className="booking-footnote">
                  <CalendarDays size={14} />{" "}
                  {CORPORATE_SHEET_WEBHOOK_URL
                    ? "Saved directly to the V6 Brewski corporate booking sheet · Tue–Sun 12 PM to 1 AM"
                    : "Pending Apps Script webhook URL (VITE_CORPORATE_SHEET_URL) · Tue–Sun 12 PM to 1 AM"}
                </p>
              </>
            )}
          </aside>
        </div>
      )}
    </div>
  );
}
