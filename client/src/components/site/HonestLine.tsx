/**
 * The honest line — one blunt sentence under every page headline, always in the
 * same slot, always in mono, always prefixed by the same short rule.
 *
 * This is the thing a visitor should be able to quote back to someone else. It
 * repeats across the site on purpose: a voice is only a voice if it is the same
 * voice on every page. Nothing here is a promise of a result.
 */
import useInView from "@/components/site/useInView";

export default function HonestLine({ children }: { children: React.ReactNode }) {
  const ref = useInView<HTMLParagraphElement>();
  return (
    <p className="honest-line" ref={ref}>
      {children}
    </p>
  );
}
