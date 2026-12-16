import { useCallback, useEffect, useRef, useState } from "react";
import { useLocation } from "wouter";
import { X } from "lucide-react";
import LeadForm from "./LeadForm";
import { LEAD_COPY } from "@/data/leads";
import {
  captureDismissed,
  hasGivenDetails,
  rememberCaptureDismissed,
} from "@/lib/leadStore";

/**
 * The slide-in card: the "ask everyone who lands" part of the brief, without
 * turning the site into a pop-up.
 *
 * Rules it follows:
 *  - never on a page that already has a form (contact, free review, privacy)
 *  - never within 45 days of the visitor dismissing it or giving details
 *  - appears on 25s on the page, 50% scroll, or exit intent — whichever first
 *  - dismissible with a visible button, the Escape key, and never traps focus
 *  - no entrance motion when prefers-reduced-motion is set
 */

const SKIP = ["/contact", "/free-review", "/privacy"];

export default function LeadCapture() {
  const [open, setOpen] = useState(false);
  const [loc] = useLocation();
  const cardRef = useRef<HTMLDivElement>(null);
  const shown = useRef(false);

  const eligible = !SKIP.some(p => loc.startsWith(p));

  const show = useCallback(() => {
    if (shown.current) return;
    if (hasGivenDetails() || captureDismissed()) return;
    shown.current = true;
    setOpen(true);
  }, []);

  const close = useCallback(() => {
    rememberCaptureDismissed();
    setOpen(false);
  }, []);

  useEffect(() => {
    if (!eligible || open) return;
    if (hasGivenDetails() || captureDismissed()) return;

    const timer = window.setTimeout(show, 25_000);

    const onScroll = () => {
      const scrollable = document.body.scrollHeight - window.innerHeight;
      if (scrollable > 0 && window.scrollY / scrollable >= 0.5) show();
    };

    const onLeave = (e: MouseEvent) => {
      // Only a real exit-intent: cursor leaving through the top of the window.
      if (e.clientY <= 8 && !e.relatedTarget) show();
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    document.addEventListener("mouseout", onLeave);

    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("scroll", onScroll);
      document.removeEventListener("mouseout", onLeave);
    };
  }, [eligible, open, show]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && close();
    window.addEventListener("keydown", onKey);
    cardRef.current?.focus({ preventScroll: true });
    return () => window.removeEventListener("keydown", onKey);
  }, [open, close]);

  if (!open || !eligible) return null;

  return (
    <div
      ref={cardRef}
      className="lead-card"
      role="dialog"
      aria-labelledby="lead-card-title"
      aria-describedby="lead-card-body"
      tabIndex={-1}
    >
      <button
        type="button"
        className="lead-card-close"
        onClick={close}
        aria-label="Close this card"
      >
        <X size={18} />
      </button>

      <p className="kicker">{LEAD_COPY.card.kicker}</p>
      <h2 id="lead-card-title" className="lead-card-title">
        {LEAD_COPY.card.title}
      </h2>
      <p id="lead-card-body" className="lead-card-body">
        {LEAD_COPY.card.body}
      </p>

      <LeadForm
        source="exit card"
        interest="review"
        variant="card"
        submitLabel={LEAD_COPY.card.submit}
        onSaved={() => setOpen(false)}
      />

      <button type="button" className="lead-card-later" onClick={close}>
        {LEAD_COPY.card.later}
      </button>
    </div>
  );
}
