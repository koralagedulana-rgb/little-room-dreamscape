import { useId } from "react";

const FRINGE = [11, 19, 27, 35, 43, 51, 59, 67, 75, 83, 91];

/** A tortoiseshell cat and velvet cushion in the original 100 × 55 footprint. */
export function SleepingCatArt() {
  const uid = useId().replace(/:/g, "");
  const id = (name: string) => `sleeping-cat-${uid}-${name}`;

  return (
    <svg
      viewBox="0 0 100 55"
      className="h-full w-full overflow-visible"
      role="img"
      aria-label="Sleeping tortoiseshell cat on an emerald velvet cushion"
    >
      <defs>
        <linearGradient id={id("fur")} x1="0" y1="0" x2="0.8" y2="1">
          <stop offset="0" stopColor="var(--cat-fur-light)" />
          <stop offset="0.5" stopColor="var(--cat-fur)" />
          <stop offset="1" stopColor="var(--cat-fur-dark)" />
        </linearGradient>
        <radialGradient id={id("head")} cx="0.35" cy="0.25" r="0.85">
          <stop offset="0" stopColor="var(--cat-fur-light)" />
          <stop offset="0.62" stopColor="var(--cat-fur)" />
          <stop offset="1" stopColor="var(--cat-fur-dark)" />
        </radialGradient>
        <linearGradient id={id("velvet")} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="var(--cat-velvet-light)" />
          <stop offset="0.5" stopColor="var(--cat-velvet)" />
          <stop offset="1" stopColor="var(--cat-velvet-dark)" />
        </linearGradient>
        <linearGradient id={id("velvet-side")} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="var(--cat-velvet)" />
          <stop offset="1" stopColor="var(--cat-velvet-deep)" />
        </linearGradient>
        <clipPath id={id("body-clip")}>
          <path d="M29 33 C30 20 43 13 59 14 C76 13 87 21 88 32 C90 40 79 44 62 43 H43 C32 44 25 40 29 33Z" />
        </clipPath>
      </defs>

      {/* Soft contact shadow and aged brass cushion fringe. */}
      <ellipse cx="51" cy="50" rx="47" ry="3.5" fill="var(--cat-shadow)" opacity="0.35" />
      <g stroke="var(--cat-fringe)" strokeWidth="1.1" strokeLinecap="round">
        {FRINGE.map((x, i) => (
          <g key={x}>
            <path d={`M${x} 46 Q${x + (i % 2 ? 1 : -1)} 49 ${x + (i % 2 ? 1.5 : -1.5)} 52`} />
            <path
              d={`M${x - 1.3} 51.5 L${x - 1.8} 54 M${x + 0.2} 51.5 L${x + 0.4} 54 M${x + 1.3} 51.5 L${x + 2} 53.5`}
              strokeWidth="0.65"
            />
          </g>
        ))}
      </g>

      {/* Emerald velvet cushion with a lower upholstered edge and gold piping. */}
      <path
        d="M7 37 Q8 32 17 31 H83 Q92 32 94 37 L93 45 Q91 49 83 49 H17 Q9 49 7 45Z"
        fill={`url(#${id("velvet-side")})`}
        stroke="var(--cat-velvet-deep)"
        strokeWidth="0.8"
      />
      <path
        d="M7 37 Q9 31 19 30 H81 Q91 31 94 37 Q91 43 81 44 H19 Q9 43 7 37Z"
        fill={`url(#${id("velvet")})`}
      />
      <path
        d="M8 38 Q12 43 20 43.5 H80 Q89 43 93 38"
        fill="none"
        stroke="var(--cat-piping)"
        strokeWidth="1.1"
      />
      <path
        d="M10 36 Q18 33 27 34 M75 34 Q85 33 91 36"
        fill="none"
        stroke="var(--cat-velvet-glint)"
        strokeWidth="0.7"
        opacity="0.65"
      />
      <path d="M17 46 H83" stroke="var(--cat-velvet-light)" strokeWidth="0.55" opacity="0.45" />
      {[20, 80].map((x) => (
        <g key={x}>
          <path
            d={`M${x} 39 L${x + (x < 50 ? 5 : -5)} 42`}
            stroke="var(--cat-velvet-dark)"
            strokeWidth="0.65"
            opacity="0.7"
          />
          <circle cx={x} cy="39" r="1" fill="var(--cat-piping)" opacity="0.65" />
        </g>
      ))}

      {/* Only the cat breathes; the cushion remains grounded. */}
      <g className="room-breathe" style={{ transformOrigin: "55px 43px" }}>
        {/* Curled tail behind the haunch. */}
        <path
          d="M80 37 C94 41 96 30 89 24 C84 19 77 21 78 27 C79 31 84 32 87 29"
          fill="none"
          stroke="var(--cat-fur-dark)"
          strokeWidth="7.2"
          strokeLinecap="round"
        />
        <path
          d="M82 36 C92 38 92 31 88 27"
          fill="none"
          stroke="var(--cat-fur-light)"
          strokeWidth="2"
          strokeLinecap="round"
          opacity="0.4"
        />
        <path
          d="M87 22 Q91 24 92 27"
          fill="none"
          stroke="var(--cat-patch)"
          strokeWidth="3.2"
          strokeLinecap="round"
          opacity="0.8"
        />

        {/* Loaf-shaped body and warm tortoiseshell patches. */}
        <path
          d="M29 33 C30 20 43 13 59 14 C76 13 87 21 88 32 C90 40 79 44 62 43 H43 C32 44 25 40 29 33Z"
          fill={`url(#${id("fur")})`}
          stroke="var(--cat-outline)"
          strokeWidth="0.8"
        />
        <g clipPath={`url(#${id("body-clip")})`}>
          <path
            d="M45 14 Q52 18 49 24 Q45 28 50 32 Q56 34 54 41 L43 43 Q38 36 41 31 Q45 26 40 22Z"
            fill="var(--cat-patch)"
            opacity="0.78"
          />
          <path
            d="M65 13 Q70 20 67 24 Q62 27 68 31 Q76 33 75 40 L82 42 L89 32 Q84 21 76 17Z"
            fill="var(--cat-patch-dark)"
            opacity="0.85"
          />
          <path
            d="M55 16 Q60 19 58 23 Q54 26 59 28"
            fill="none"
            stroke="var(--cat-patch-light)"
            strokeWidth="2.6"
            strokeLinecap="round"
            opacity="0.55"
          />
          <path
            d="M33 24 Q45 17 58 18"
            fill="none"
            stroke="var(--cat-fur-glint)"
            strokeWidth="1.2"
            strokeLinecap="round"
            opacity="0.4"
          />
          <path
            d="M59 39 Q69 42 79 38"
            fill="none"
            stroke="var(--cat-fur-dark)"
            strokeWidth="1.2"
            opacity="0.6"
          />
        </g>

        {/* Tail wraps around the front of the sleeping body. */}
        <path
          d="M85 37 C76 43 57 45 43 40"
          fill="none"
          stroke={`url(#${id("fur")})`}
          strokeWidth="5.4"
          strokeLinecap="round"
        />
        <path
          d="M82 38 C72 42 60 42 53 41"
          fill="none"
          stroke="var(--cat-fur-glint)"
          strokeWidth="0.8"
          strokeLinecap="round"
          opacity="0.45"
        />
        <path
          d="M73 40 L77 41"
          stroke="var(--cat-patch)"
          strokeWidth="3.6"
          strokeLinecap="round"
          opacity="0.85"
        />

        {/* Rounded head, small pointed ears, and velvet-dark facial detail. */}
        <path
          d="M15 25 L15 14 L24 21 M31 20 L39 14 L38 28"
          fill={`url(#${id("head")})`}
          stroke="var(--cat-outline)"
          strokeWidth="0.8"
          strokeLinejoin="round"
        />
        <path
          d="M17 20 L17.5 16.5 L22 21 M33 21 L37 17 L36.5 23"
          fill="var(--cat-ear)"
          opacity="0.75"
        />
        <path
          d="M13 30 C13 21 21 18 28 19 C37 19 42 26 40 34 C39 41 32 44 24 42 C16 42 11 37 13 30Z"
          fill={`url(#${id("head")})`}
          stroke="var(--cat-outline)"
          strokeWidth="0.8"
        />
        <path
          d="M25 20 Q29 24 27 28 Q23 30 26 34"
          fill="none"
          stroke="var(--cat-patch)"
          strokeWidth="3.4"
          strokeLinecap="round"
          opacity="0.9"
        />
        <path
          d="M15 27 Q18 23 21 24"
          fill="none"
          stroke="var(--cat-fur-glint)"
          strokeWidth="1"
          strokeLinecap="round"
          opacity="0.45"
        />
        <path
          d="M16 31 Q19 33.5 22 31 M29 31 Q32 33.5 35 30.5"
          fill="none"
          stroke="var(--cat-face)"
          strokeWidth="1"
          strokeLinecap="round"
        />
        <ellipse cx="25.5" cy="36" rx="5.8" ry="3.4" fill="var(--cat-muzzle)" opacity="0.85" />
        <path
          d="M23.5 34.5 Q25.5 33.5 27.5 34.5 Q26.5 36 25.5 36 Q24.5 36 23.5 34.5Z"
          fill="var(--cat-nose)"
        />
        <path
          d="M25.5 36 V37 M25.5 37 Q23.5 39 22 37.5 M25.5 37 Q27.5 39 29 37.5"
          fill="none"
          stroke="var(--cat-face)"
          strokeWidth="0.65"
          strokeLinecap="round"
        />
        <path
          d="M19 36 L10 34.5 M19 38 L9 39 M32 36 L41 34 M32 38 L41 40"
          fill="none"
          stroke="var(--cat-whisker)"
          strokeWidth="0.55"
          strokeLinecap="round"
          opacity="0.7"
        />

        {/* Tucked forepaws. */}
        <path
          d="M29 39 Q34 36 40 40 Q42 43 37 44 H30 Q26 43 29 39Z"
          fill="var(--cat-fur-light)"
          stroke="var(--cat-outline)"
          strokeWidth="0.6"
        />
        <path
          d="M33 41.5 V43 M36 41.5 V43"
          stroke="var(--cat-face)"
          strokeWidth="0.55"
          strokeLinecap="round"
        />
      </g>

      <text
        x="10"
        y="9"
        fontSize="8"
        fill="var(--cat-sleep)"
        className="room-zzz"
        fontFamily="Fraunces, serif"
        fontStyle="italic"
        letterSpacing="1.2"
      >
        z z
      </text>
    </svg>
  );
}
