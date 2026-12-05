import { useId } from "react";

/** A walnut desk calendar with antique brass rings and an aged parchment leaf. */
export function CalendarArt() {
  const id = useId().replace(/:/g, "");
  const now = new Date();
  const wood = `url(#${id}-wood)`;
  const brass = `url(#${id}-brass)`;
  const paper = `url(#${id}-paper)`;

  return (
    <svg viewBox="0 0 80 100" className="h-full w-full overflow-visible" aria-hidden="true">
      <defs>
        <linearGradient id={`${id}-wood`} x1="0" y1="0" x2="1" y2="1">
          <stop stopColor="var(--calendar-walnut-light)" />
          <stop offset=".45" stopColor="var(--calendar-walnut)" />
          <stop offset="1" stopColor="var(--calendar-walnut-dark)" />
        </linearGradient>
        <linearGradient id={`${id}-brass`} x1="0" x2="1">
          <stop stopColor="var(--calendar-brass-dark)" />
          <stop offset=".4" stopColor="var(--calendar-brass-light)" />
          <stop offset=".7" stopColor="var(--calendar-brass)" />
          <stop offset="1" stopColor="var(--calendar-brass-dark)" />
        </linearGradient>
        <linearGradient id={`${id}-paper`} x1="0" y1="0" x2="0" y2="1">
          <stop stopColor="var(--calendar-parchment)" />
          <stop offset="1" stopColor="var(--calendar-parchment-shadow)" />
        </linearGradient>
      </defs>

      <ellipse cx="41" cy="97" rx="38" ry="3" fill="var(--calendar-shadow)" opacity=".28" />
      <rect x="4" y="7" width="76" height="91" rx="5" fill="var(--calendar-shadow)" opacity=".35" />
      <rect x="1" y="5" width="78" height="91" rx="5" fill="var(--calendar-walnut-dark)" />
      <rect x="2.5" y="6.5" width="75" height="88" rx="4" fill={wood} />
      <path d="M6 7 H74 Q77 7 77 10" fill="none" stroke="var(--calendar-walnut-light)" strokeWidth="1.2" opacity=".8" />
      <path d="M5 43 Q27 39 48 43 T75 42 M5 82 Q29 78 52 82 T75 81" fill="none" stroke="var(--calendar-walnut-light)" strokeWidth=".45" opacity=".35" />
      <rect x="5" y="9" width="70" height="84" rx="2" fill="var(--calendar-brass-dark)" />
      <rect x="6.2" y="10.2" width="67.6" height="81.6" rx="1" fill="var(--calendar-brass)" />
      <rect x="8" y="12" width="64" height="78" rx="1" fill={paper} />
      <path d="M8 12 H72 V34 H8Z" fill="var(--calendar-oxblood)" />
      <path d="M9 33 H71" stroke="var(--calendar-brass-light)" strokeWidth=".8" opacity=".75" />

      {[14, 28, 42, 56, 70].map((x) => (
        <g key={x}>
          <rect x={x - 2} y="1" width="4" height="15" rx="2" fill="var(--calendar-brass-dark)" />
          <rect x={x - 1.2} y=".5" width="2.4" height="14" rx="1.2" fill={brass} />
          <circle cx={x} cy="13" r="1.5" fill="var(--calendar-walnut-dark)" />
          <circle cx={x - .4} cy="12.5" r=".55" fill="var(--calendar-brass-light)" />
        </g>
      ))}

      <text x="40" y="27" fontSize="8.5" textAnchor="middle" fill="var(--calendar-parchment)" fontFamily="Fraunces, serif" fontWeight="600" letterSpacing="1.5">
        {now.toLocaleString("en", { month: "short" }).toUpperCase()}
      </text>
      <text x="40" y="66" fontSize="34" textAnchor="middle" fill="var(--calendar-oxblood)" fontFamily="Fraunces, serif" fontWeight="600">
        {now.getDate()}
      </text>
      <text x="40" y="79" fontSize="6.2" textAnchor="middle" fill="var(--calendar-ink)" fontFamily="Fraunces, serif" letterSpacing="1">
        {now.toLocaleString("en", { weekday: "long" }).toUpperCase()}
      </text>
      <path d="M28 86 H36 M44 86 H52" stroke="var(--calendar-brass)" strokeWidth=".7" />
      <path d="M40 84.5 L41.5 86 L40 87.5 L38.5 86Z" fill="var(--calendar-brass)" />
      <path d="M64 90 H72 V82 Q69 87 64 90Z" fill="var(--calendar-parchment-shadow)" />
      <path d="M64 90 Q68 86 72 82" fill="none" stroke="var(--calendar-ink)" strokeWidth=".45" opacity=".45" />
      <path d="M3 92 H77" stroke="var(--calendar-brass)" strokeWidth=".65" opacity=".7" />
    </svg>
  );
}
