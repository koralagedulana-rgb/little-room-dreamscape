import { useId } from "react";
import stormySpires from "@/assets/stormy-gothic-spires.jpg";

/** Grand gothic tracery window; a separate catalog piece with a tall 1:1.9 footprint. */
export function CathedralWindow() {
  const id = useId().replace(/:/g, "");
  const clipId = `cathedral-clip-${id}`;
  const woodId = `cathedral-wood-${id}`;
  const brassId = `cathedral-brass-${id}`;
  const glazeId = `cathedral-glaze-${id}`;
  const foilId = `cathedral-foil-${id}`;
  const trefoilId = `cathedral-trefoil-${id}`;

  return (
    <svg
      viewBox="0 0 120 228"
      className="h-full w-full overflow-visible"
      role="img"
      aria-label="Carved walnut cathedral window with brass tracery overlooking gothic spires on a stormy night"
    >
      <defs>
        <clipPath id={clipId}>
          <path d="M15 211V82Q15 45 60 13Q105 45 105 82V211Z" />
        </clipPath>
        <linearGradient id={woodId} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="var(--window-edge)" />
          <stop offset="0.28" stopColor="var(--window-wood)" />
          <stop offset="0.7" stopColor="var(--window-wood-dark)" />
          <stop offset="1" stopColor="var(--window-wood)" />
        </linearGradient>
        <linearGradient id={brassId} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="var(--window-brass-light)" />
          <stop offset="0.45" stopColor="var(--window-brass)" />
          <stop offset="1" stopColor="var(--window-brass-dark)" />
        </linearGradient>
        <linearGradient id={glazeId} x1="0" y1="0" x2="0.8" y2="1">
          <stop offset="0" stopColor="var(--window-night-glow)" stopOpacity="0.16" />
          <stop offset="0.48" stopColor="var(--window-storm)" stopOpacity="0.06" />
          <stop offset="1" stopColor="var(--window-storm-deep)" stopOpacity="0.42" />
        </linearGradient>
        <path
          id={foilId}
          d="M0-11C5-11 7-7 5-3C10-5 14-1 12 4C10 8 6 8 3 5C5 10 1 14-4 12C-8 10-8 6-5 3C-10 5-14 1-12-4C-10-8-6-8-3-5C-5-10-1-14 4-12Z"
        />
        <path
          id={trefoilId}
          d="M0-11C6-11 8-5 4-1C11-2 13 6 7 9C3 11 0 8 0 4C0 8-3 11-7 9C-13 6-11-2-4-1C-8-5-6-11 0-11Z"
        />
      </defs>

      {/* Wall shadow and layered carved walnut archivolt. */}
      <path d="M7 220V83Q7 42 62 6Q117 42 117 83V220Z" fill="var(--window-shadow)" opacity="0.32" />
      <path d="M5 218V82Q5 39 60 3Q115 39 115 82V218Z" fill="var(--window-wood-dark)" />
      <path
        d="M9 214V82Q9 43 60 8Q111 43 111 82V214Z"
        fill={`url(#${woodId})`}
        stroke="var(--window-edge)"
        strokeWidth="0.8"
      />
      <path
        d="M12 212V82Q12 44 60 10Q108 44 108 82V212"
        fill="none"
        stroke={`url(#${brassId})`}
        strokeWidth="1.1"
      />
      <path
        d="M7 89V213M113 89V213M12 72Q24 39 57 13M108 72Q96 39 63 13"
        fill="none"
        stroke="var(--window-edge)"
        strokeWidth="0.65"
        opacity="0.62"
      />

      {/* Stormy night beyond the glazing. */}
      <g clipPath={`url(#${clipId})`}>
        <rect x="14" y="11" width="92" height="201" fill="var(--window-storm-deep)" />
        <image
          href={stormySpires}
          x="13"
          y="10"
          width="94"
          height="203"
          preserveAspectRatio="xMidYMid slice"
        />
        <rect x="13" y="10" width="94" height="203" fill={`url(#${glazeId})`} />
        <path
          d="M20 42L43 19M18 90L69 25M52 116L99 59M21 179L50 145M70 202L100 168"
          fill="none"
          stroke="var(--window-glass)"
          strokeWidth="1.1"
          opacity="0.12"
        />
        <g stroke="var(--window-rain)" strokeWidth="0.45" opacity="0.3">
          {Array.from({ length: 24 }, (_, i) => {
            const x = 17 + ((i * 37) % 88);
            const y = 20 + ((i * 29) % 184);
            return (
              <path
                key={i}
                d={`M${x} ${y}l-2.2 8`}
                className="cathedral-rain"
                style={{ animationDelay: `${-(i % 7) * 0.19}s` }}
              />
            );
          })}
        </g>

        {/* Diamond-leading glints within the four tall lights. */}
        {[28, 49, 71, 92].map((x) => (
          <g key={x} fill="none" stroke="var(--window-glass)" strokeWidth="0.35" opacity="0.15">
            <path d={`M${x - 8} 136L${x + 8} 153M${x + 8} 136L${x - 8} 153`} />
            <path d={`M${x - 8} 159L${x + 8} 176M${x + 8} 159L${x - 8} 176`} />
            <path d={`M${x - 8} 182L${x + 8} 199M${x + 8} 182L${x - 8} 199`} />
          </g>
        ))}
      </g>

      {/* Apex rosette wheel and quatrefoil cusping. */}
      <circle cx="60" cy="53" r="23" fill="none" stroke="var(--window-wood-dark)" strokeWidth="4.8" />
      <circle cx="60" cy="53" r="21.8" fill="none" stroke="var(--window-wood)" strokeWidth="2.5" />
      <circle cx="60" cy="53" r="20.4" fill="none" stroke={`url(#${brassId})`} strokeWidth="0.75" />
      <use href={`#${foilId}`} transform="translate(60 53) scale(1.23)" fill="none" stroke="var(--window-wood-dark)" strokeWidth="3.1" />
      <use href={`#${foilId}`} transform="translate(60 53) scale(1.23)" fill="none" stroke="var(--window-wood)" strokeWidth="1.65" />
      <use href={`#${foilId}`} transform="translate(60 53) scale(1.23)" fill="none" stroke="var(--window-brass-light)" strokeWidth="0.38" opacity="0.85" />

      {/* Twin pointed sub-arches, each with pierced trefoil tracery. */}
      <path
        d="M16 128V108Q16 90 38 76Q60 90 60 108V128M60 128V108Q60 90 82 76Q104 90 104 108V128"
        fill="none"
        stroke="var(--window-wood-dark)"
        strokeWidth="4.3"
        strokeLinejoin="round"
      />
      <path
        d="M17 127V108Q17 91 38 78Q59 91 59 108V127M61 127V108Q61 91 82 78Q103 91 103 108V127"
        fill="none"
        stroke="var(--window-wood)"
        strokeWidth="2.2"
      />
      <path
        d="M18 108Q18 92 38 80Q58 92 58 108M62 108Q62 92 82 80Q102 92 102 108"
        fill="none"
        stroke="var(--window-brass)"
        strokeWidth="0.6"
      />
      {[38, 82].map((x) => (
        <g key={x} transform={`translate(${x} 99) scale(.82)`}>
          <use href={`#${trefoilId}`} fill="none" stroke="var(--window-wood-dark)" strokeWidth="3.5" />
          <use href={`#${trefoilId}`} fill="none" stroke="var(--window-wood)" strokeWidth="1.8" />
          <use href={`#${trefoilId}`} fill="none" stroke="var(--window-brass-light)" strokeWidth="0.42" />
        </g>
      ))}

      {/* Four cusped lancet heads and leaded rectangular panes. */}
      {[28, 49, 71, 92].map((x) => (
        <g key={x} fill="none" strokeLinejoin="round">
          <path
            d={`M${x - 10} 129V120Q${x - 10} 113 ${x} 107Q${x + 10} 113 ${x + 10} 120V129`}
            stroke="var(--window-wood-dark)"
            strokeWidth="3.3"
          />
          <path
            d={`M${x - 9} 128V120Q${x - 9} 114 ${x} 109Q${x + 9} 114 ${x + 9} 120V128`}
            stroke="var(--window-brass)"
            strokeWidth="0.55"
          />
        </g>
      ))}
      <g clipPath={`url(#${clipId})`} stroke="var(--window-lead)" strokeWidth="1.15">
        {[141, 164, 187, 207].map((y) => (
          <path key={y} d={`M16 ${y}H104`} />
        ))}
      </g>
      <g clipPath={`url(#${clipId})`} stroke="var(--window-glass)" strokeWidth="0.28" opacity="0.32">
        {[140.4, 163.4, 186.4, 206.4].map((y) => (
          <path key={y} d={`M16 ${y}H104`} />
        ))}
      </g>

      {/* Slender walnut colonnettes, carved capitals, and brass inlay. */}
      {[16, 38, 60, 82, 104].map((x) => (
        <g key={x}>
          <path d={`M${x} 120V212`} stroke="var(--window-wood-dark)" strokeWidth="3.6" />
          <path d={`M${x - 0.45} 121V211`} stroke="var(--window-wood)" strokeWidth="1.8" />
          <path d={`M${x - 0.85} 122V210`} stroke="var(--window-brass)" strokeWidth="0.42" opacity="0.9" />
          <rect x={x - 3.2} y="118" width="6.4" height="3.4" rx="0.7" fill="var(--window-wood-dark)" />
          <rect x={x - 2.6} y="118.3" width="5.2" height="1.5" rx="0.5" fill={`url(#${brassId})`} />
          <path d={`M${x - 2.5} 122L${x} 125L${x + 2.5} 122`} fill="var(--window-wood)" />
        </g>
      ))}

      {/* Small brass pins and a stepped, projecting sill. */}
      {[94, 139, 181, 207].flatMap((y) => [9, 111].map((x) => (
        <circle key={`${x}-${y}`} cx={x} cy={y} r="1.15" fill={`url(#${brassId})`} />
      )))}
      <path d="M5 211H115L120 219H0Z" fill="var(--window-edge)" />
      <path d="M3 215H117" stroke="var(--window-brass-light)" strokeWidth="0.65" opacity="0.75" />
      <rect x="1" y="219" width="118" height="5" rx="0.7" fill={`url(#${woodId})`} />
      <path d="M2 219.5H118" stroke="var(--window-brass)" strokeWidth="0.7" />
      <path d="M6 224H114V228H6Z" fill="var(--window-wood-dark)" />
    </svg>
  );
}
