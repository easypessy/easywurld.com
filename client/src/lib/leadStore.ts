/**
 * Remembers that this visitor has already given us their details, so no form
 * asks them again for a while.
 *
 * localStorage can throw (Safari private mode, embedded webviews, storage
 * disabled). Every call here is wrapped, because a failed write must never be
 * the reason a form does not submit.
 */

export const LEAD_SUBMITTED_KEY = "easywurld:lead";
const DISMISS_KEY = "easywurld:capture-dismissed";
/** Long enough to stop nagging, short enough to be useful again next season. */
const COOLDOWN_DAYS = 45;

const read = (key: string): number => {
  try {
    const raw = window.localStorage.getItem(key);
    const at = raw ? Number(JSON.parse(raw).at) : 0;
    return Number.isFinite(at) ? at : 0;
  } catch {
    return 0;
  }
};

const write = (key: string) => {
  try {
    window.localStorage.setItem(key, JSON.stringify({ at: Date.now() }));
  } catch {
    /* nothing to do — the form still works */
  }
};

const withinCooldown = (at: number) =>
  at > 0 && Date.now() - at < COOLDOWN_DAYS * 24 * 60 * 60 * 1000;

export const hasGivenDetails = () => withinCooldown(read(LEAD_SUBMITTED_KEY));
export const captureDismissed = () => withinCooldown(read(DISMISS_KEY));

export const rememberLeadSubmitted = () => write(LEAD_SUBMITTED_KEY);
export const rememberCaptureDismissed = () => write(DISMISS_KEY);
