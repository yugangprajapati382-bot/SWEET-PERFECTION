import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Reveal, ImageReveal } from "../animations/Reveal.jsx";
import { reducedMotion } from "../animations/smoothScroll.js";
import ProductCard from "../components/ProductCard.jsx";
import QuickView from "../components/QuickView.jsx";
import ReviewSlider from "../components/ReviewSlider.jsx";
import Newsletter from "../components/Newsletter.jsx";
import { Loader, ErrorBox } from "../components/Status.jsx";
import useFetch from "../hooks/useFetch.js";
import usePageTitle from "../hooks/usePageTitle.js";

const TILES = [
  { to: "/shop?category=cinnamon-rolls", title: "Cinnamon rolls", img: "/images/roll-tall.jpg", cta: "Shop rolls" },
  { to: "/shop?category=viennoiserie", title: "Croissants", img: "/images/croissant.jpg", cta: "Shop viennoiserie" },
  { to: "/shop?category=viennoiserie", title: "Morning buns", img: "/images/swirl-tall.jpg", cta: "Shop viennoiserie" },
  { to: "/shop?category=pastries", title: "Pastries", cta: "Browse" },
  { to: "/shop?category=cakes", title: "Celebration cakes", cta: "Browse", dark: true },
  { to: "/shop?category=special-desserts", title: "Special desserts", cta: "Browse" },
];
const GALLERY = [
  ["/images/roll.jpg", "Glazed cinnamon roll"], ["/images/cafe.jpg", "The bakery counter in morning light"],
  ["/images/box.jpg", "A morning bun in its gift box"], ["/images/croissant.jpg", "Golden croissant"], ["/images/roll-tall.jpg", "Caramel pooling around a roll"],
];

export default function Home() {
  usePageTitle("", "Maison Doré is a luxury bakery for hand-laminated croissants, cinnamon rolls and small-batch desserts.");
  const page = useRef(null);
  const track = useRef(null);
  const [quick, setQuick] = useState(null);
  const { data, loading, error, reload } = useFetch("/products", { featured: true, limit: 4 });

  // All the GSAP lives in one context so leaving the page cleans every trigger up.
  useEffect(() => {
    if (reducedMotion()) return;
    const mm = gsap.matchMedia();
    const ctx = gsap.context(() => {
      gsap.from(".hero h1 .line > span", { yPercent: 110, duration: 1.4, ease: "power4.out", stagger: 0.16, delay: 0.6 });
      gsap.from(".hero .sub, .hero .cta", { y: 24, opacity: 0, duration: 1, stagger: 0.15, delay: 1.2, ease: "power3.out" });
      gsap.to(".hero-bg img", { yPercent: -10, ease: "none", scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: true } });
      gsap.fromTo(".craft-img", { scale: 1 }, { scale: 1.25, ease: "none", scrollTrigger: { trigger: ".craft", start: "top top", end: "bottom bottom", scrub: true } });
      gsap.from(".tile", { y: 50, opacity: 0, duration: 1, stagger: 0.12, ease: "power3.out", scrollTrigger: { trigger: ".tiles", start: "top 80%" } });
      // Horizontal gallery on wide screens only. Phones get a native swipe row.
      mm.add("(min-width: 801px)", () => {
        const el = track.current;
        const dist = () => el.scrollWidth - window.innerWidth;
        gsap.to(el, { x: () => -dist(), ease: "none", scrollTrigger: { trigger: ".h-gallery", pin: true, scrub: 1, end: () => "+=" + dist(), invalidateOnRefresh: true } });
      });
    }, page);
    return () => { mm.revert(); ctx.revert(); };
  }, []);

  // Products arrive after first paint and change the page height, so re-measure.
  useEffect(() => { ScrollTrigger.refresh(); }, [data]);

  return (
    <div ref={page}>
      <section className="hero">
        <div className="hero-bg"><img src="/images/roll.jpg" alt="A cinnamon roll with cream glaze and caramel running down its sides" fetchpriority="high" /></div>
        <div className="hero-copy">
          <h1><span className="line"><span>The art of</span></span><span className="line"><span>sweet perfection.</span></span></h1>
          <p className="sub">Hand-laminated pastry and slow-fermented rolls, baked each morning in small batches.</p>
          <div className="cta">
            <Link className="btn fill" to="/collections"><span>Explore menu</span><i>&rarr;</i></Link>
            <Link className="btn" to="/shop"><span>Order now</span><i>&rarr;</i></Link>
          </div>
        </div>
      </section>

      <section className="sec story">
        <ImageReveal src="/images/cafe.jpg" alt="Sunlit Maison Doré bakery interior with a marble counter" style={{ aspectRatio: "4/5" }} />
        <Reveal>
          <p className="tag">About Maison Doré</p>
          <h2>Butter, patience, and time.</h2>
          <p className="lead">We bake fewer things, and we bake them slower.</p>
          <p className="muted">Every dough rests overnight, every layer is folded by hand, and every tray leaves the oven when it is ready, not before. The result is pastry with a shatter, a crumb and a caramel depth you can taste from the doorway.</p>
          <p style={{ marginTop: "2rem" }}><Link className="btn" to="/about"><span>Our story</span><i>&rarr;</i></Link></p>
        </Reveal>
      </section>

      <section className="sec alt">
        <div className="head"><Reveal><h2>The signature<br />collection</h2></Reveal><Reveal><p className="muted" style={{ maxWidth: "22rem" }}>Rolls, croissants, buns, cakes and special desserts, each made in small batches.</p></Reveal></div>
        <div className="tiles">
          {TILES.map((t) => (
            <Link key={t.title} to={t.to} className={`tile ${t.img ? "" : "plain"} ${t.dark ? "dk" : ""}`}>
              {t.img && <img src={t.img} alt="" loading="lazy" />}
              <h3>{t.title}</h3><span className="more">{t.cta}</span>
            </Link>
          ))}
        </div>
      </section>

      <section className="craft">
        <div className="pin"><img className="craft-img" src="/images/croissant.jpg" alt="A glossy, golden butter croissant" loading="lazy" /></div>
        <div className="steps">
          <p className="tag" style={{ color: "var(--sand)" }}>Our craft</p>
          {[["Cultured butter", "We start with butter that has a real tang. It carries the flavour through every fold."],
            ["Slow rise", "Dough rests for over a day in the cold. Nothing is rushed and nothing is boosted."],
            ["Folded by hand", "Each sheet is turned and folded by hand until the layers are thin enough to catch the light."],
            ["Baked at dawn", "The first tray goes in before sunrise, so the shelves are full when the doors open."]].map(([h, p], i) => (
            <Reveal key={h} className="step"><small>Step {i + 1}</small><h2>{h}</h2><p>{p}</p></Reveal>
          ))}
        </div>
      </section>

      <section className="sec">
        <div className="head"><Reveal><h2>Fresh from<br />the oven</h2></Reveal><Link className="btn" to="/shop"><span>View the full shop</span><i>&rarr;</i></Link></div>
        {loading && <Loader label="Loading the menu" />}
        {error && <ErrorBox message={error} onRetry={reload} />}
        {data && <div className="products">{data.products.map((p, i) => <ProductCard key={p._id} product={p} onQuick={setQuick} delay={i * 0.08} />)}</div>}
        {data && !data.products.length && <p className="muted">The menu is being updated. Please check back soon.</p>}
      </section>

      <section className="h-gallery">
        <div className="head"><h2>Gallery</h2><Link className="btn" to="/gallery"><span>Open gallery</span><i>&rarr;</i></Link></div>
        <div className="track" ref={track}>
          {GALLERY.map(([src, alt]) => <div className="frame" key={src}><img src={src} alt={alt} loading="lazy" /></div>)}
        </div>
      </section>

      <ReviewSlider />
      <Newsletter />
      <QuickView product={quick} onClose={() => setQuick(null)} />
    </div>
  );
}
