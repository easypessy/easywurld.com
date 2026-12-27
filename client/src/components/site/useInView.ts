import { useEffect, useRef } from "react";

/**
 * Adds `in` to the element the first time it is scrolled into view.
 *
 * Same contract as Reveal: one shot, never replayed, and under
 * prefers-reduced-motion the class lands immediately so nothing moves at all.
 * The element's own class list is left alone, so a server render and the
 * reduced-motion render are byte-identical to the no-JS render.
 */
export default function useInView<T extends HTMLElement>() {
  const ref = useRef<T>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (reduce.matches || typeof IntersectionObserver === "undefined") {
      el.classList.add("in");
      return;
    }

    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.classList.add("in");
          io.disconnect();
        }
      },
      { rootMargin: "0px 0px -6% 0px", threshold: 0.12 }
    );

    io.observe(el);
    return () => io.disconnect();
  }, []);

  return ref;
}
