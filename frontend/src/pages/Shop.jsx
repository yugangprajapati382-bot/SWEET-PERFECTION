import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import PageHero from "../components/PageHero.jsx";
import ProductCard from "../components/ProductCard.jsx";
import QuickView from "../components/QuickView.jsx";
import { Loader, ErrorBox } from "../components/Status.jsx";
import useFetch from "../hooks/useFetch.js";
import usePageTitle from "../hooks/usePageTitle.js";

export default function Shop() {
  usePageTitle("Shop", "Order cinnamon rolls, croissants, morning buns and gift boxes from Maison Doré.");
  const [params, setParams] = useSearchParams();
  const category = params.get("category") || "";
  const q = params.get("q") || "";
  const [text, setText] = useState(q);
  const [quick, setQuick] = useState(null);
  const cats = useFetch("/categories");
  const { data, loading, error, reload } = useFetch("/products", { category: category || undefined, q: q || undefined, limit: 48 });

  // Wait for a short pause in typing before searching.
  useEffect(() => {
    const t = setTimeout(() => {
      if (text === q) return;
      const next = new URLSearchParams(params);
      text ? next.set("q", text) : next.delete("q");
      setParams(next, { replace: true });
    }, 350);
    return () => clearTimeout(t);
  }, [text]); // eslint-disable-line

  const pick = (slug) => {
    const next = new URLSearchParams(params);
    slug ? next.set("category", slug) : next.delete("category");
    setParams(next);
  };

  return (
    <>
      <PageHero eyebrow="Shop" title="Fresh from the oven.">Add to your cart and we'll have it ready.</PageHero>
      <section className="sec">
        <div className="tools">
          <button className={`chip ${!category ? "on" : ""}`} onClick={() => pick("")}>All</button>
          {cats.data?.map((c) => <button key={c._id} className={`chip ${category === c.slug ? "on" : ""}`} onClick={() => pick(c.slug)}>{c.name}</button>)}
          <input type="search" value={text} onChange={(e) => setText(e.target.value)} placeholder="Search the menu" aria-label="Search products" />
        </div>
        {loading && <Loader label="Loading the menu" />}
        {error && <ErrorBox message={error} onRetry={reload} />}
        {data && (
          <div className="products">
            {data.products.map((p, i) => <ProductCard key={p._id} product={p} onQuick={setQuick} delay={(i % 4) * 0.07} />)}
            {!data.products.length && <p className="empty">Nothing here yet. Try another collection or a different search.</p>}
          </div>
        )}
      </section>
      <QuickView product={quick} onClose={() => setQuick(null)} />
    </>
  );
}
