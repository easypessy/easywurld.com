/**
 * The Docket — the second half of the Ledger idea.
 *
 * A page opens with the record card in the hero. It now closes with a docket:
 * the same facts, restated the way a shop restates them — what this page was,
 * what happens next, and the terms, in one small block that looks like it came
 * out of a till. Numbered, so the site reads as a series rather than a pile.
 *
 * It is decoration with a job: no claim here is invented, and every line is
 * already true somewhere else on the page.
 */
import useInView from "@/components/site/useInView";

export type DocketProps = {
  /** Position in the series. Home is 01, and it runs in nav order. */
  no: string;
  /** The one-line restatement: what this page has just said. */
  line: string;
  /** What the page held, in a few words. */
  held: string;
  /** What the reader does now. */
  next: string;
  /** The terms. Small print that is genuinely true. */
  terms: string;
};

export default function Docket({ no, line, held, next, terms }: DocketProps) {
  const ref = useInView<HTMLElement>();

  return (
    <aside className="docket" aria-label="Docket" ref={ref}>
      <div className="docket-top">
        <span className="docket-brand">Easywurld</span>
        <span className="docket-no">No. {no}</span>
      </div>

      <p className="docket-line">{line}</p>

      <dl className="docket-rows">
        <div>
          <dt>On this page</dt>
          <dd>{held}</dd>
        </div>
        <div>
          <dt>Next</dt>
          <dd>{next}</dd>
        </div>
      </dl>

      <p className="docket-terms">{terms}</p>
      <div className="docket-code" aria-hidden="true" />
    </aside>
  );
}
