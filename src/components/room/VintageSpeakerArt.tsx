import { useId } from "react";

const FREQUENCIES = [54, 60, 70, 80, 90, 100, 120, 140, 160];

/** A 1930s walnut valve radio in the original 70 × 100 speaker footprint. */
export function VintageSpeakerArt({ playing = false }: { playing?: boolean | undefined }) {
  const uid = useId().replace(/:/g, "");
  const id = (name: string) => `speaker-${uid}-${name}`;

  return (
    <svg
      viewBox="0 0 70 100"
      className="h-full w-full overflow-visible"
      role="img"
      aria-label={playing ? "Vintage walnut radio, playing music" : "Vintage walnut radio"}
      data-playing={playing}
    >
      <defs>
        <linearGradient id={id("cabinet")} x1="0" y1="0" x2="1" y2="0.85">
          <stop offset="0" stopColor="var(--speaker-walnut-light)" />
          <stop offset="0.28" stopColor="var(--speaker-walnut)" />
          <stop offset="0.72" stopColor="var(--speaker-walnut-dark)" />
          <stop offset="1" stopColor="var(--speaker-walnut-deep)" />
        </linearGradient>
        <linearGradient id={id("bevel")} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="var(--speaker-walnut-highlight)" />
          <stop offset="0.18" stopColor="var(--speaker-walnut)" />
          <stop offset="1" stopColor="var(--speaker-walnut-deep)" />
        </linearGradient>
        <linearGradient id={id("brass")} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="var(--speaker-brass-light)" />
          <stop offset="0.38" stopColor="var(--speaker-brass)" />
          <stop offset="0.72" stopColor="var(--speaker-brass-dark)" />
          <stop offset="1" stopColor="var(--speaker-brass-light)" />
        </linearGradient>
        <radialGradient id={id("dial")} cx="0.45" cy="0.35" r="0.8">
          <stop offset="0" stopColor="var(--speaker-amber-light)" />
          <stop offset="0.55" stopColor="var(--speaker-amber)" />
          <stop offset="1" stopColor="var(--speaker-amber-dark)" />
        </radialGradient>
        <linearGradient id={id("glass")} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="var(--speaker-glass-glint)" stopOpacity="0.65" />
          <stop offset="0.35" stopColor="var(--speaker-glass)" stopOpacity="0.12" />
          <stop offset="1" stopColor="var(--speaker-glass)" stopOpacity="0.42" />
        </linearGradient>
        <radialGradient id={id("cone")}>
          <stop offset="0" stopColor="var(--speaker-cloth-dark)" />
          <stop offset="0.68" stopColor="var(--speaker-cloth)" />
          <stop offset="1" stopColor="var(--speaker-walnut-deep)" />
        </radialGradient>
        <pattern id={id("weave")} width="4" height="4" patternUnits="userSpaceOnUse">
          <rect width="4" height="4" fill="var(--speaker-cloth)" />
          <path
            d="M0 0 L2 2 L4 0 M0 2 L2 4 L4 2"
            fill="none"
            stroke="var(--speaker-cloth-light)"
            strokeWidth="0.65"
            opacity="0.65"
          />
          <path
            d="M0 1 L1 2 L0 3 M4 1 L3 2 L4 3"
            fill="none"
            stroke="var(--speaker-cloth-dark)"
            strokeWidth="0.6"
            opacity="0.75"
          />
        </pattern>
        <clipPath id={id("cabinet-clip")}>
          <path d="M5 92 V31 C5 13 17 3 35 3 C53 3 65 13 65 31 V92 Q65 97 60 97 H10 Q5 97 5 92Z" />
        </clipPath>
        <clipPath id={id("grille-clip")}>
          <path d="M13 67 V44 C13 34 22 28 35 28 C48 28 57 34 57 44 V67 Q57 71 53 71 H17 Q13 71 13 67Z" />
        </clipPath>
      </defs>

      {/* Grounded contact shadow and restrained amber spill while playing. */}
      <ellipse cx="36" cy="98" rx="31" ry="2" fill="var(--speaker-shadow)" opacity="0.42" />
      <ellipse
        cx="35"
        cy="57"
        rx="34"
        ry="45"
        fill="var(--speaker-amber)"
        opacity={playing ? 0.12 : 0.025}
        className="speaker-warmth"
        data-playing={playing}
      />

      {/* Turned walnut feet with brass ferrules. */}
      {[15, 55].map((x) => (
        <g key={x}>
          <path
            d={`M${x - 3} 91 H${x + 3} L${x + 2} 98 H${x - 2}Z`}
            fill={`url(#${id("bevel")})`}
            stroke="var(--speaker-walnut-deep)"
            strokeWidth="0.7"
          />
          <rect x={x - 2.5} y="96" width="5" height="2.2" rx="0.8" fill={`url(#${id("brass")})`} />
        </g>
      ))}

      {/* Rounded cathedral cabinet and layered bevelled mouldings. */}
      <path
        d="M5 92 V31 C5 13 17 3 35 3 C53 3 65 13 65 31 V92 Q65 97 60 97 H10 Q5 97 5 92Z"
        fill={`url(#${id("cabinet")})`}
        stroke="var(--speaker-walnut-deep)"
        strokeWidth="1.4"
      />
      <g clipPath={`url(#${id("cabinet-clip")})`} fill="none" strokeLinecap="round">
        <path
          d="M8 19 C21 15 29 21 42 15 S59 12 65 18 M5 27 C18 23 27 31 40 24 S56 22 66 26 M4 82 C18 76 28 86 43 79 S58 77 67 81 M5 89 C20 84 28 91 43 86 S57 85 66 88"
          stroke="var(--speaker-grain)"
          strokeWidth="0.65"
          opacity="0.55"
        />
        <path
          d="M13 6 C21 14 16 22 24 29 M50 5 C43 14 51 20 46 28 M9 72 C18 77 16 88 24 96 M58 69 C49 78 57 86 50 96"
          stroke="var(--speaker-walnut-highlight)"
          strokeWidth="0.45"
          opacity="0.32"
        />
        <path d="M61 13 V94" stroke="var(--speaker-shadow)" strokeWidth="4" opacity="0.2" />
      </g>
      <path
        d="M8.5 90 V32 C8.5 16 19 6.5 35 6.5 C51 6.5 61.5 16 61.5 32 V90 Q61.5 93.5 58 93.5 H12 Q8.5 93.5 8.5 90Z"
        fill="none"
        stroke="var(--speaker-walnut-highlight)"
        strokeWidth="1"
        opacity="0.65"
      />
      <path
        d="M10.5 89 V33 C10.5 18 20 9 35 9 C50 9 59.5 18 59.5 33 V89"
        fill="none"
        stroke="var(--speaker-brass-dark)"
        strokeWidth="0.65"
        opacity="0.75"
      />

      {/* Illuminated frequency dial, with visible valve filaments behind glass. */}
      <rect
        x="15"
        y="12"
        width="40"
        height="13"
        rx="6.2"
        fill="var(--speaker-walnut-deep)"
        stroke={`url(#${id("brass")})`}
        strokeWidth="1.2"
      />
      <rect
        x="17"
        y="13.5"
        width="36"
        height="10"
        rx="4.8"
        fill={`url(#${id("dial")})`}
        opacity={playing ? 1 : 0.72}
        className="speaker-dial"
        data-playing={playing}
      />
      <g className="speaker-valves" data-playing={playing}>
        {[21, 49].map((x) => (
          <g key={x}>
            <path
              d={`M${x - 2} 21 V17 Q${x - 2} 14 ${x} 14 Q${x + 2} 14 ${x + 2} 17 V21Z`}
              fill={`url(#${id("glass")})`}
              stroke="var(--speaker-glass-glint)"
              strokeWidth="0.4"
            />
            <path
              d={`M${x} 15 V20 M${x - 1.2} 20 H${x + 1.2}`}
              stroke="var(--speaker-amber-light)"
              strokeWidth="0.6"
              opacity={playing ? 1 : 0.45}
            />
          </g>
        ))}
      </g>
      <path d="M24 20 H46" stroke="var(--speaker-dial-ink)" strokeWidth="0.55" opacity="0.8" />
      {FREQUENCIES.map((f, i) => {
        const x = 24 + i * 2.75;
        return (
          <path
            key={f}
            d={`M${x} 17.5 V20`}
            stroke="var(--speaker-dial-ink)"
            strokeWidth={i % 2 ? 0.35 : 0.55}
          />
        );
      })}
      <text
        x="35"
        y="16.8"
        textAnchor="middle"
        fontSize="2.8"
        fontFamily="Georgia, serif"
        letterSpacing="0.8"
        fill="var(--speaker-dial-ink)"
      >
        SHORT WAVE
      </text>
      <path d="M41.5 15 V22" stroke="var(--speaker-needle)" strokeWidth="0.75" />
      <path
        d="M18.5 14.5 Q27 11.8 36 14"
        fill="none"
        stroke="var(--speaker-glass-glint)"
        strokeWidth="0.7"
        opacity="0.55"
      />

      {/* Arched speaker cone under aged herringbone cloth. */}
      <path
        d="M12 67 V44 C12 33.5 21.5 27 35 27 C48.5 27 58 33.5 58 44 V67 Q58 72 53 72 H17 Q12 72 12 67Z"
        fill="var(--speaker-walnut-deep)"
        stroke={`url(#${id("brass")})`}
        strokeWidth="1"
      />
      <g clipPath={`url(#${id("grille-clip")})`}>
        <rect x="13" y="28" width="44" height="43" fill={`url(#${id("cone")})`} />
        <g
          className="speaker-driver"
          data-playing={playing}
          style={{ transformOrigin: "35px 50px" }}
        >
          <circle
            cx="35"
            cy="50"
            r="17"
            fill="none"
            stroke="var(--speaker-cloth-light)"
            strokeWidth="1.2"
            opacity="0.28"
          />
          <circle
            cx="35"
            cy="50"
            r="11"
            fill="none"
            stroke="var(--speaker-cloth-dark)"
            strokeWidth="1.1"
            opacity="0.5"
          />
        </g>
        <rect x="13" y="28" width="44" height="43" fill={`url(#${id("weave")})`} opacity="0.9" />
        <path
          d="M15 30 Q35 38 55 30 M14 66 Q35 59 56 66"
          fill="none"
          stroke="var(--speaker-cloth-light)"
          strokeWidth="0.65"
          opacity="0.45"
        />
      </g>
      <path
        d="M15 66 V44 C15 35.5 23 30 35 30 C47 30 55 35.5 55 44 V66"
        fill="none"
        stroke="var(--speaker-cloth-light)"
        strokeWidth="0.55"
        opacity="0.5"
      />

      {/* Central brass crest. */}
      <path
        d="M35 43 L40 46 V51 C40 55 37.5 57 35 58 C32.5 57 30 55 30 51 V46Z"
        fill={`url(#${id("brass")})`}
        stroke="var(--speaker-brass-dark)"
        strokeWidth="0.65"
      />
      <path
        d="M35 45.5 V54.5 M32.5 48.5 H37.5 M33 52.5 Q35 50.5 37 52.5"
        fill="none"
        stroke="var(--speaker-brass-dark)"
        strokeWidth="0.65"
      />
      <circle cx="35" cy="48" r="1.1" fill="var(--speaker-brass-light)" />

      {/* Knurled tuning and volume knobs, indicator lamp, and maker's plate. */}
      {[20, 50].map((x) => (
        <g key={x}>
          <circle cx={x} cy="80" r="6" fill="var(--speaker-walnut-deep)" opacity="0.7" />
          <circle
            cx={x}
            cy="79"
            r="5"
            fill={`url(#${id("brass")})`}
            stroke="var(--speaker-brass-dark)"
            strokeWidth="0.75"
          />
          {Array.from({ length: 12 }).map((_, i) => {
            const angle = (i * Math.PI) / 6;
            const x1 = x + Math.cos(angle) * 4.1;
            const y1 = 79 + Math.sin(angle) * 4.1;
            const x2 = x + Math.cos(angle) * 4.8;
            const y2 = 79 + Math.sin(angle) * 4.8;
            return (
              <path
                key={i}
                d={`M${x1} ${y1} L${x2} ${y2}`}
                stroke="var(--speaker-brass-dark)"
                strokeWidth="0.45"
              />
            );
          })}
          <circle
            cx={x}
            cy="79"
            r="2.8"
            fill="var(--speaker-brass)"
            stroke="var(--speaker-brass-light)"
            strokeWidth="0.45"
          />
          <path d={`M${x} 76.7 V78.2`} stroke="var(--speaker-dial-ink)" strokeWidth="0.65" />
        </g>
      ))}
      <circle
        cx="35"
        cy="78.5"
        r="1.7"
        fill="var(--speaker-walnut-deep)"
        stroke="var(--speaker-brass-dark)"
        strokeWidth="0.45"
      />
      <circle
        cx="35"
        cy="78.5"
        r="0.9"
        fill="var(--speaker-amber-light)"
        opacity={playing ? 1 : 0.35}
        className="speaker-jewel"
        data-playing={playing}
      />
      <rect
        x="25"
        y="86.5"
        width="20"
        height="4.2"
        rx="1"
        fill={`url(#${id("brass")})`}
        stroke="var(--speaker-brass-dark)"
        strokeWidth="0.45"
      />
      <text
        x="35"
        y="89.4"
        textAnchor="middle"
        fontSize="2.5"
        fontFamily="Georgia, serif"
        letterSpacing="0.65"
        fill="var(--speaker-dial-ink)"
      >
        AUREL • 1936
      </text>
      <circle cx="11" cy="89" r="0.7" fill="var(--speaker-brass)" />
      <circle cx="59" cy="89" r="0.7" fill="var(--speaker-brass)" />
    </svg>
  );
}
