/**
 * Original vector illustrations used while a project has no screenshot yet.
 * All shapes are inline SVG with CSS classes so they stay crisp and lightweight.
 */
function InvoicesArt() {
  return (
    <>
      <rect className="pa-panel-soft" x="92" y="46" width="228" height="142" rx="13" />
      <rect className="pa-panel" x="76" y="58" width="232" height="146" rx="13" />

      <circle className="pa-accent-fill" cx="98" cy="80" r="8" />
      <rect className="pa-line" x="114" y="76" width="66" height="7" rx="3.5" />
      <rect className="pa-accent-soft" x="260" y="72" width="30" height="15" rx="7.5" />
      <rect className="pa-thin" x="90" y="98" width="204" height="1" />

      {[112, 132, 152].map((y, index) => (
        <g key={y}>
          <circle className="pa-accent-soft" cx="100" cy={y + 5} r="6" />
          <rect
            className="pa-line-soft"
            x="114"
            y={y + 1}
            width={index === 1 ? 92 : 74}
            height="7"
            rx="3.5"
          />
          <rect className="pa-line-soft" x="228" y={y + 2} width="24" height="6" rx="3" />
        </g>
      ))}

      <rect className="pa-accent-soft" x="262" y="112" width="48" height="76" rx="10" />
      <rect className="pa-accent-fill" x="273" y="125" width="26" height="6" rx="3" />
      <rect className="pa-line" x="273" y="141" width="18" height="4" rx="2" />
      <rect className="pa-line-soft" x="273" y="152" width="26" height="4" rx="2" />
      <rect className="pa-line-soft" x="273" y="163" width="20" height="4" rx="2" />

      <g transform="translate(296 164)">
        <rect className="pa-accent-fill" width="56" height="34" rx="9" />
        <text
          className="pa-text pa-text-bright"
          x="28"
          y="22"
          textAnchor="middle"
          fontSize="12"
          letterSpacing="1"
        >
          PDF
        </text>
      </g>

      <circle className="pa-accent-fill" cx="66" cy="44" r="15" />
      <path className="pa-check" d="m59 44 5 5 9-10" />

      <circle className="pa-dot-soft" cx="336" cy="54" r="4" />
      <circle className="pa-dot-soft" cx="52" cy="196" r="3" />
      <circle className="pa-accent-fill" cx="352" cy="204" r="3" />
    </>
  );
}

function ChartArt() {
  const bars = [
    { x: 102, y: 165, height: 28 },
    { x: 140, y: 152, height: 41 },
    { x: 178, y: 158, height: 35 },
    { x: 216, y: 132, height: 61 },
    { x: 254, y: 116, height: 77 },
    { x: 292, y: 88, height: 105 },
  ];

  return (
    <>
      <rect className="pa-panel" x="70" y="42" width="260" height="166" rx="15" />
      <rect className="pa-line" x="88" y="60" width="82" height="7" rx="3.5" />
      <rect className="pa-line-soft" x="88" y="74" width="48" height="5" rx="2.5" />

      {[108, 140, 172].map((y) => (
        <line className="pa-thin" key={y} x1="88" x2="312" y1={y} y2={y} />
      ))}

      {bars.map((bar, index) => (
        <rect
          key={bar.x}
          className={index === bars.length - 1 ? 'pa-accent-fill' : 'pa-accent-soft'}
          x={bar.x}
          y={bar.y}
          width="24"
          height={bar.height}
          rx="5"
        />
      ))}

      <polyline
        className="pa-route"
        points={bars.map((bar) => `${bar.x + 12},${bar.y - 12}`).join(' ')}
      />
      {bars.map((bar) => (
        <circle
          key={`dot-${bar.x}`}
          className="pa-node pa-node--path"
          cx={bar.x + 12}
          cy={bar.y - 12}
          r="4"
        />
      ))}

      <circle className="pa-accent-fill" cx="344" cy="60" r="4" />
      <circle className="pa-dot-soft" cx="52" cy="188" r="3" />
    </>
  );
}

function LibraryArt() {
  return (
    <>
      <rect className="pa-thin" x="84" y="190" width="232" height="2" rx="1" />

      <g transform="rotate(-10 148 136)">
        <rect className="pa-panel-soft" x="114" y="80" width="64" height="114" rx="9" />
        <rect className="pa-accent-soft" x="122" y="88" width="48" height="44" rx="6" />
        <rect className="pa-line-soft" x="122" y="144" width="38" height="6" rx="3" />
        <rect className="pa-line-soft" x="122" y="156" width="26" height="5" rx="2.5" />
      </g>

      <g transform="rotate(10 254 136)">
        <rect className="pa-panel-soft" x="222" y="80" width="64" height="114" rx="9" />
        <rect className="pa-accent-soft" x="230" y="88" width="48" height="44" rx="6" />
        <rect className="pa-line-soft" x="230" y="144" width="38" height="6" rx="3" />
        <rect className="pa-line-soft" x="230" y="156" width="26" height="5" rx="2.5" />
      </g>

      <rect className="pa-panel" x="156" y="52" width="88" height="142" rx="11" />
      <rect className="pa-accent-fill" x="166" y="62" width="68" height="8" rx="4" />
      <rect className="pa-accent-soft" x="166" y="78" width="68" height="62" rx="8" />
      <circle className="pa-accent-fill" cx="200" cy="109" r="19" />
      <path d="m195 100 16 9-16 9Z" fill="#ffffff" />

      <rect className="pa-line-soft" x="166" y="154" width="46" height="6" rx="3" />
      <rect className="pa-line-soft" x="166" y="166" width="30" height="5" rx="2.5" />

      <rect className="pa-accent-soft" x="92" y="50" width="28" height="14" rx="7" />
      <rect className="pa-accent-soft" x="286" y="56" width="20" height="14" rx="7" />
      <circle className="pa-dot-soft" cx="76" cy="94" r="3" />
      <circle className="pa-accent-fill" cx="326" cy="104" r="4" />
    </>
  );
}

const artwork = {
  invoices: InvoicesArt,
  chart: ChartArt,
  library: LibraryArt,
};

export default function ProjectArtwork({ visual, label, note }) {
  const Art = artwork[visual] ?? InvoicesArt;

  return (
    <div className="project-art" data-visual={visual}>
      <svg
        className="project-art-svg"
        viewBox="0 0 400 250"
        role="img"
        aria-label={label}
        preserveAspectRatio="xMidYMid meet"
      >
        <Art />
      </svg>
      <span className="project-art-note" aria-hidden="true">
        {note}
      </span>
    </div>
  );
}
