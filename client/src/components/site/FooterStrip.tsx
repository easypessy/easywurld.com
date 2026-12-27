import useInView from "@/components/site/useInView";

/**
 * The whole studio in one line, under the footer links.
 *
 * Every fact on it is already true elsewhere on the site — it is a summary, not
 * a claim. It lifts in item by item the first time it is seen, and does not move
 * at all under prefers-reduced-motion. Nothing scrolls: a marquee would fail the
 * audit's "nothing auto-rotates" check and, worse, nobody can quote a moving
 * line back to a friend.
 */
const FACTS = [
  "Lagos",
  "Seven services",
  "Prices as ranges",
  "Concept work labelled",
  "No invented results",
  "One team, first message to handover",
  "Written scope before anything starts",
];

export default function FooterStrip() {
  const ref = useInView<HTMLDivElement>();

  return (
    <div className="ftr-strip" aria-label="The studio in one line" ref={ref}>
      {FACTS.map(f => (
        <span key={f}>{f}</span>
      ))}
    </div>
  );
}
