// "Almoço e jantar": the page takes the tone (light or dark) of the section that sits in the
// middle of the screen. Sections say theirs with data-tone="dark"; no attribute means light.
// The colours fade between the two in system.css. While the page is moving fast (a menu jump,
// a flick on the phone) the tone waits, so the sections passed on the way do not flash.
export function startTone() {
  const root = document.documentElement;
  const sections = [...document.querySelectorAll('main > section, main > article > section')];
  if (!sections.length) return;
  let lastY = scrollY, lastT = performance.now(), frame = 0, later = 0;

  const toneHere = () => {
    const mid = innerHeight / 2;
    const s = sections.find((el) => { const b = el.getBoundingClientRect(); return b.top <= mid && b.bottom > mid; });
    return s ? s.dataset.tone || 'light' : null;
  };
  const apply = () => { const t = toneHere(); if (t && root.dataset.tone !== t) root.dataset.tone = t; };
  const check = () => {
    frame = 0;
    const now = performance.now(), speed = Math.abs(scrollY - lastY) / Math.max(1, now - lastT);
    lastY = scrollY; lastT = now;
    clearTimeout(later);
    if (speed > 2.2) later = setTimeout(check, 140); else apply();
  };
  const onScroll = () => { if (!frame) frame = requestAnimationFrame(check); };

  apply();
  addEventListener('scroll', onScroll, { passive: true });
  addEventListener('resize', onScroll);
  return () => {
    removeEventListener('scroll', onScroll);
    removeEventListener('resize', onScroll);
    cancelAnimationFrame(frame); clearTimeout(later);
  };
}
