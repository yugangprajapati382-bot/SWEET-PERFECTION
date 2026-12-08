import { useEffect } from "react";

// Sets the tab title and meta description for each page (good for SEO and for people with many tabs).
export default function usePageTitle(title, description) {
  useEffect(() => {
    document.title = title ? `${title} | Maison Doré` : "Maison Doré | Luxury Bakery & Patisserie";
    if (description) document.querySelector('meta[name="description"]')?.setAttribute("content", description);
  }, [title, description]);
}
