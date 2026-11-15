import { useId } from 'react';

// Ghost art ported from claude-companion's scripts/gen-icons.mjs, so the
// portfolio shows the same character the app puts in the menu bar.
const PALETTES = {
  white:  { top: '#ffffff', bottom: '#c3c8de', spark: '#e6ebff' },
  blue:   { top: '#7cc0ff', bottom: '#1d63f5', spark: '#3fb2ff' },
  purple: { top: '#c3b0ff', bottom: '#7652ee', spark: '#9d84ff' },
  orange: { top: '#ffc77a', bottom: '#ff8418', spark: '#ffae3d' },
  green:  { top: '#9af7c6', bottom: '#22d283', spark: '#4fe8a4' },
};
const EYE = '#1b1830';
const BODY =
  'M12 32C12 21 21 13 32 13C43 13 52 21 52 32V50' +
  'C52 54 49.5 55.5 47 55.5C44.8 55.5 43 54 42 52.2' +
  'C41 54 39.2 55.5 37 55.5C34.8 55.5 33 54 32 52.2' +
  'C31 54 29.2 55.5 27 55.5C24.8 55.5 23 54 22 52.2' +
  'C21 54 19.2 55.5 17 55.5C14.5 55.5 12 54 12 50Z';

const Eyes = ({ happy }) =>
  [25.5, 38.5].map((x) =>
    happy ? (
      <path key={x} d={`M${x - 4} 36Q${x} 29 ${x + 4} 36`} fill="none" stroke={EYE} strokeWidth="2.9" strokeLinecap="round" />
    ) : (
      <g key={x}>
        <ellipse cx={x} cy="34" rx="5" ry="6" fill="#fff" />
        <ellipse cx={x + 0.7} cy="34.6" rx="3.3" ry="4.3" fill={EYE} />
      </g>
    ),
  );

export const Ghost = ({ color, happy = false, sparks = false, badge = null, size = 44, className }) => {
  const id = useId().replace(/:/g, '');
  const p = PALETTES[color];
  return (
    <svg viewBox="0 0 64 64" width={size} height={size} className={className} aria-hidden="true">
      <defs>
        <linearGradient id={`b${id}`} x1="0.3" y1="0" x2="0.6" y2="1">
          <stop offset="0" stopColor={p.top} />
          <stop offset="1" stopColor={p.bottom} />
        </linearGradient>
      </defs>
      <path d={BODY} fill={`url(#b${id})`} stroke="rgba(0,0,0,.18)" strokeWidth=".8" />
      <ellipse cx="42" cy="19.5" rx="4.6" ry="2.6" transform="rotate(32 42 19.5)" fill="#fff" opacity=".6" />
      <Eyes happy={happy} />
      {sparks && (
        <g stroke={p.spark} strokeWidth="2.8" strokeLinecap="round">
          <line x1="48.5" y1="8.5" x2="50.8" y2="3.5" />
          <line x1="52.5" y1="12.5" x2="57.5" y2="9.8" />
        </g>
      )}
      {badge && (
        <g>
          <circle cx="51" cy="13" r="9.5" fill="#ff3b30" />
          <text x="51" y="17.3" textAnchor="middle" fontFamily="Inter, system-ui, sans-serif" fontWeight="700" fontSize="12" fill="#fff">
            {badge}
          </text>
        </g>
      )}
    </svg>
  );
};

const STATES = [
  { color: 'white',  label: 'Idle' },
  { color: 'blue',   label: 'Connected' },
  { color: 'purple', label: 'Working', bounce: true },
  { color: 'orange', label: 'Needs you', badge: '2' },
  { color: 'green',  label: 'Done', happy: true, sparks: true },
];

const CompanionVisual = () => (
  <div className="viz viz--companion">
    <ul className="viz__ghosts" aria-label="Menu bar states">
      {STATES.map(({ label, bounce, ...ghost }) => (
        <li key={label} className="viz__ghost">
          <Ghost {...ghost} className={bounce ? 'viz__ghost-bounce' : undefined} />
          <span>{label}</span>
        </li>
      ))}
    </ul>

    <div className="viz__panel viz__popup" aria-label="Example permission popup">
      <div className="viz__popup-head">
        <Ghost color="orange" size={30} />
        <div>
          <p className="viz__popup-title">Permission needed</p>
          <p className="viz__popup-sub">portfolio · Bash</p>
        </div>
      </div>
      <p className="viz__popup-cmd">npm run build</p>
      <div className="viz__popup-actions">
        <span className="viz__btn viz__btn--primary">Allow</span>
        <span className="viz__btn">Deny</span>
        <span className="viz__btn viz__btn--ghost">Go to terminal</span>
      </div>
    </div>
  </div>
);

export default CompanionVisual;
