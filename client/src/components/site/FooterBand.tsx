import { MARQUEE } from "@/data/content";
import useInView from "@/components/site/useInView";

/**
 * The band under the hero. It used to be a marquee that scrolled for ever.
 *
 * It says the same eight things, in the same order, and now prints in once from
 * the left when it first comes into view — then stops for good. Reasons:
 * an infinite animation is exactly what "nothing auto-rotates" is there to
 * catch, it repeats a footer strip that is already static, and a line that
 * never stops moving is a line nobody reads twice.
 */
export default function FooterBand() {
  const ref = useInView<HTMLDivElement>();

  return (
    <div className="band" aria-hidden="true" ref={ref}>
      <div className="band-track">
        {MARQUEE.map(t => (
          <span className="band-item" key={t}>
            {t}
          </span>
        ))}
      </div>
    </div>
  );
}
