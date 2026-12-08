import { Link } from "react-router-dom";
import PageHero from "../components/PageHero.jsx";
import { Reveal } from "../animations/Reveal.jsx";
import usePageTitle from "../hooks/usePageTitle.js";

const SERVICES = [
  ["Custom celebration cakes", "Tiered, layered or single-serve. Tell us the occasion and we design the cake around it."],
  ["Gifting and boxes", "Hand-packed boxes of rolls, croissants and buns, ready for birthdays, thank-yous and festivals."],
  ["Catering and events", "Pastry tables, breakfast boxes and dessert counters for offices, weddings and private dinners."],
  ["Morning subscription", "A fresh box on your doorstep on the days you choose. Pause or skip any time."],
];

export default function Services() {
  usePageTitle("Services", "Custom cakes, gifting boxes, catering and morning subscriptions from Maison Doré.");
  return (
    <>
      <PageHero eyebrow="Services" title="Made for your table.">From a single box to a full dessert counter.</PageHero>
      <section className="sec">
        <div className="svc">
          {SERVICES.map(([title, text], i) => (
            <Reveal key={title} delay={(i % 2) * 0.1} className="svc-card">
              <span className="num">0{i + 1}</span>
              <h3>{title}</h3>
              <p className="muted">{text}</p>
              <Link className="btn" to={`/contact?topic=${encodeURIComponent(title)}`}><span>Enquire</span><i>&rarr;</i></Link>
            </Reveal>
          ))}
        </div>
      </section>
    </>
  );
}
