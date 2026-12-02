/**
 * The Leyline mark. Geometry is fixed by `docs/brand/README.md` in the main
 * repository - viewBox 0 0 100 100, beads at 50,15 / 19,76 / 81,76 with
 * r 11.5, one notch cut from the bead each edge leaves. Don't nudge it here;
 * regenerate it there.
 *
 * The mask ids are fixed rather than generated because this renders once per
 * page, in the nav. A second instance on the same page would need them made
 * unique.
 */
export function Mark({ size = 20 }: { size?: number }) {
  return (
    <svg
      viewBox="0 0 100 100"
      width={size}
      height={size}
      role="img"
      aria-label="Leyline"
      className="shrink-0"
    >
      <defs>
        <mask id="ley-nav-apex" maskUnits="userSpaceOnUse" x="0" y="0" width="100" height="100">
          <rect x="0" y="0" width="100" height="100" fill="#000" />
          <circle cx="50" cy="15" r="11.5" fill="#FFF" />
          <line x1="45.57" y1="23.71" x2="36.51" y2="41.54" stroke="#000" strokeWidth="8.6" strokeLinecap="round" />
        </mask>
        <mask id="ley-nav-left" maskUnits="userSpaceOnUse" x="0" y="0" width="100" height="100">
          <rect x="0" y="0" width="100" height="100" fill="#000" />
          <circle cx="19" cy="76" r="11.5" fill="#FFF" />
          <line x1="28.78" y1="76" x2="48.78" y2="76" stroke="#000" strokeWidth="8.6" strokeLinecap="round" />
        </mask>
      </defs>

      <g stroke="#FFFFFF" strokeWidth="5.4" strokeLinecap="round" fill="none">
        <line x1="45.57" y1="23.71" x2="23.43" y2="67.29" />
        <line x1="28.78" y1="76" x2="71.23" y2="76" />
      </g>
      <circle cx="81" cy="76" r="11.5" fill="#F0B429" />
      <circle cx="19" cy="76" r="11.5" fill="#4D6BFF" mask="url(#ley-nav-left)" />
      <circle cx="50" cy="15" r="11.5" fill="#FF3D9A" mask="url(#ley-nav-apex)" />
    </svg>
  );
}
