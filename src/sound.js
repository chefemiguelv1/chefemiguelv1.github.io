// Sound on the page: only one thing plays with sound at a time (the hero film or one of the
// films that start by themselves). Browsers only allow sound after the visitor has touched the
// page, so the first tap, click or key anywhere is announced to the films ("mcs-gesture"), and
// the one on screen turns its music on. Taps on a film's own buttons do not count, so they do
// not fight the button the visitor pressed.
let touched = false;
export const hasGesture = () => touched || !!navigator.userActivation?.hasBeenActive;

const mark = (e) => {
  if (touched) return;
  touched = true;
  if (!e.target.closest?.('.afilm, .hero__sound')) dispatchEvent(new Event('mcs-gesture'));
};
if (typeof window !== 'undefined') {
  addEventListener('pointerdown', mark, { capture: true });
  addEventListener('keydown', mark, { capture: true });
}

// Tell the others to go quiet: whoever is not `who` mutes itself.
export const claimSound = (who) => dispatchEvent(new CustomEvent('mcs-sound', { detail: who }));
