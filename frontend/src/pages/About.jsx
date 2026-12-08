import { Link } from "react-router-dom";
import PageHero from "../components/PageHero.jsx";
import { Reveal, ImageReveal } from "../animations/Reveal.jsx";
import Newsletter from "../components/Newsletter.jsx";
import usePageTitle from "../hooks/usePageTitle.js";

export default function About() {
  usePageTitle("About", "The story behind Maison Doré: slow dough, cultured butter and small-batch baking.");
  return (
    <>
      <PageHero eyebrow="About" title="Slow bread, sweet patience.">We bake fewer things, and we bake them slower.</PageHero>
      <section className="sec story">
        <Reveal>
          <h2>Where we began</h2>
          <p className="lead">A small counter, a long table and one rule: never rush the dough.</p>
          <p className="muted">Maison Doré started as a single oven and a stubborn idea. Great pastry is mostly time, so we let every dough rest overnight, fold each layer by hand and bake in small batches so every pastry leaves the oven at its best.</p>
        </Reveal>
        <ImageReveal src="/images/cafe.jpg" alt="Inside the bakery" style={{ aspectRatio: "5/4" }} />
      </section>
      <section className="sec alt">
        <div className="values">
          {[["Ingredients first", "Cultured butter, real vanilla, single-origin cacao. We buy less, and we buy better."],
            ["Made by hand", "Every roll is shaped and every croissant is folded by a person, not a machine."],
            ["Baked fresh", "We bake each morning and sell what is ready. Nothing waits on a shelf overnight."]].map(([h, p], i) => (
            <Reveal key={h} delay={i * 0.1}><h3>{h}</h3><p className="muted">{p}</p></Reveal>
          ))}
        </div>
        <p style={{ marginTop: "3rem" }}><Link className="btn dark" to="/shop"><span>Taste for yourself</span><i>&rarr;</i></Link></p>
      </section>
      <Newsletter />
    </>
  );
}
