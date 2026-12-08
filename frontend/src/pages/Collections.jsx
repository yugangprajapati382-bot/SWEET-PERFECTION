import { Link } from "react-router-dom";
import PageHero from "../components/PageHero.jsx";
import { Reveal } from "../animations/Reveal.jsx";
import { Loader, ErrorBox } from "../components/Status.jsx";
import useFetch from "../hooks/useFetch.js";
import usePageTitle from "../hooks/usePageTitle.js";

// Starter photos for the seeded categories. New categories fall back to the bakery interior.
const PHOTO = { "cinnamon-rolls": "/images/roll-tall.jpg", viennoiserie: "/images/croissant.jpg", gifting: "/images/box-tall.jpg" };

export default function Collections() {
  usePageTitle("Collections", "Browse every Maison Doré collection: cinnamon rolls, viennoiserie, gifting and more.");
  const { data, loading, error, reload } = useFetch("/categories");
  return (
    <>
      <PageHero eyebrow="Collections" title="Every bake, in its place.">Pick a collection to see what is ready today.</PageHero>
      <section className="sec">
        {loading && <Loader />}
        {error && <ErrorBox message={error} onRetry={reload} />}
        <div className="tiles">
          {data?.map((c, i) => (
            <Reveal key={c._id} delay={(i % 3) * 0.08}>
              <Link to={`/shop?category=${c.slug}`} className={`tile ${PHOTO[c.slug] ? "" : "plain"}`}>
                {PHOTO[c.slug] && <img src={PHOTO[c.slug]} alt="" loading="lazy" />}
                <h3>{c.name}</h3><span className="more">{c.count} {c.count === 1 ? "item" : "items"}</span>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>
    </>
  );
}
