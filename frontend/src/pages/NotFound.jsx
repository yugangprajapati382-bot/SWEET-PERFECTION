import { Link } from "react-router-dom";
import PageHero from "../components/PageHero.jsx";
import usePageTitle from "../hooks/usePageTitle.js";

export default function NotFound() {
  usePageTitle("Page not found");
  return (
    <>
      <PageHero eyebrow="404" title="This page has crumbled.">The page you are looking for doesn't exist.</PageHero>
      <section className="sec"><Link className="btn dark" to="/"><span>Back to the homepage</span></Link></section>
    </>
  );
}
