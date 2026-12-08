import { useEffect, useRef } from "react";

// A small ring that follows the mouse and grows over images and cards. Skipped on touch screens.
export default function CustomCursor() {
  const ref = useRef(null);
  useEffect(() => {
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    if (!fine || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const el = ref.current;
    const move = (e) => { el.style.opacity = 1; el.style.left = e.clientX + "px"; el.style.top = e.clientY + "px"; };
    const over = (e) => el.classList.toggle("big", !!e.target.closest?.(".frame,.tile,.card"));
    window.addEventListener("mousemove", move);
    document.addEventListener("mouseover", over);
    return () => { window.removeEventListener("mousemove", move); document.removeEventListener("mouseover", over); };
  }, []);
  return <div ref={ref} className="cur" aria-hidden="true" />;
}
