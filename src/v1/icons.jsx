// Small icons shared by the film buttons. With sound on, three bars move like a level meter.
export function SoundIcon({ on }) {
  return (
    <svg className={'sico' + (on ? ' sico--on' : '')} viewBox="0 0 24 24" aria-hidden="true">
      <path className="sico__spk" d="M3.5 9.2h3.2L11 5.6v12.8l-4.3-3.6H3.5z" />
      {on
        ? <g className="sico__bars"><rect x="14" y="9" width="1.8" height="6" rx=".9" /><rect x="17.2" y="7" width="1.8" height="10" rx=".9" /><rect x="20.4" y="10" width="1.8" height="4" rx=".9" /></g>
        : <path className="sico__x" d="M15.5 9.5l5 5M20.5 9.5l-5 5" />}
    </svg>
  );
}

// The round play sign in the middle of a film the browser did not let start by itself.
export function PlayMark() {
  return <i className="pmark" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M8 5v14l11-7z" /></svg></i>;
}

export function FullIcon() {
  return (
    <svg className="sico" viewBox="0 0 24 24" aria-hidden="true">
      <path className="sico__line" d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5" />
    </svg>
  );
}
