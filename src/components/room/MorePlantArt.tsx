import { useId } from "react";

type MorePlantType = "ivygarland" | "heartleaf" | "rubberplant" | "peacelily";
const green = "var(--botanical-green)";
const light = "var(--botanical-light)";
const dark = "var(--botanical-dark)";
const stem = "var(--botanical-stem)";

function Leaf({ x, y, angle, size = 1, heart = false, pale = false }: {
  x: number; y: number; angle: number; size?: number; heart?: boolean; pale?: boolean;
}) {
  return <g transform={`translate(${x} ${y}) rotate(${angle}) scale(${size})`}>
    <path d={heart ? "M0 0 C-16 -8 -15 -28 -6 -29 Q0 -29 0 -23 Q0 -29 6 -29 C15 -28 16 -8 0 0Z" : "M0 0 C-16 -8 -16 -28 0 -38 C16 -28 16 -8 0 0Z"} fill={pale ? light : green} stroke={dark} strokeWidth=".5" />
    <path d={heart ? "M0 -2 V-23 M0 -9 L-7 -16 M0 -13 L7 -20" : "M0 -2 V-34 M0 -11 L-8 -20 M0 -19 L7 -27"} fill="none" stroke="var(--botanical-vein)" strokeWidth=".75" opacity=".7" />
    <path d={heart ? "M-3 -5 Q-9 -14 -5 -24" : "M-3 -7 Q-9 -19 -3 -30"} fill="none" stroke="var(--botanical-gloss)" strokeWidth="1.2" opacity=".45" />
  </g>;
}

export function MorePlantArt({ type }: { type: MorePlantType }) {
  const id = useId();
  const brass = `url(#${id}-brass)`;
  const defs = <defs><linearGradient id={`${id}-brass`}>
    <stop stopColor="var(--botanical-brass-shadow)" />
    <stop offset=".35" stopColor="var(--botanical-brass-light)" />
    <stop offset=".65" stopColor="var(--botanical-brass)" />
    <stop offset="1" stopColor="var(--botanical-brass-shadow)" />
  </linearGradient></defs>;

  if (type === "ivygarland") {
    return <svg viewBox="0 0 300 90" className="h-full w-full overflow-visible" aria-hidden="true">
      {defs}
      {[12, 150, 288].map(x => <circle key={x} cx={x} cy="12" r="2.5" fill={brass} />)}
      <g className="botanical-sway">
        <path d="M12 12 Q81 64 150 12 Q219 64 288 12" fill="none" stroke={stem} strokeWidth="2" />
        {Array.from({ length: 35 }, (_, i) => {
          const x = 15 + i * 7.8;
          const t = ((x - 12) % 138) / 138;
          const y = Math.round((12 + 104 * t * (1 - t)) * 100) / 100;
          return <g key={i} transform={`translate(${x} ${y}) rotate(${i % 2 ? 48 : -48}) scale(.62)`}>
            <path d="M0 0 L-7 -7 L-14 -8 L-10 -17 L-14 -24 L-5 -23 L0 -33 L5 -23 L14 -24 L10 -17 L14 -8 L7 -7Z" fill={i % 3 ? green : light} stroke={dark} strokeWidth=".6" />
            <path d="M0 0 V-28 M0 -10 L-9 -15 M0 -16 L9 -20" stroke="var(--botanical-vein)" fill="none" strokeWidth=".8" />
          </g>;
        })}
        {[{ x: 75, length: 36 }, { x: 215, length: 42 }].map(({ x, length }) => <g key={x}>
          <path d={`M${x} 38 q-8 20 0 ${length}`} fill="none" stroke={stem} />
          {[0, 1, 2, 3].map(i => <Leaf key={i} x={x - 3} y={46 + i * 9} angle={i % 2 ? 125 : -125} size={.38} heart pale={i % 2 === 0} />)}
        </g>)}
      </g>
    </svg>;
  }

  if (type === "heartleaf") {
    return <svg viewBox="0 0 90 162" className="h-full w-full overflow-visible" aria-hidden="true">
      {defs}
      <circle cx="45" cy="3" r="2.5" fill="none" stroke="var(--botanical-brass)" />
      <path d="M45 6 L24 40 M45 6 V40 M45 6 L66 40" stroke="var(--botanical-brass)" fill="none" strokeDasharray="2 1" />
      <path d="M23 40 H67 Q66 59 56 64 H34 Q24 59 23 40Z" fill="var(--botanical-ceramic)" stroke={dark} />
      <ellipse cx="45" cy="40" rx="22" ry="4" fill="var(--botanical-soil)" stroke="var(--botanical-brass)" />
      <path d="M25 45 H65 M32 58 H58" stroke="var(--botanical-brass)" strokeWidth="1.5" />
      {[{ x: 21, end: 122 }, { x: 34, end: 155 }, { x: 52, end: 143 }, { x: 66, end: 113 }].map(({ x, end }, i) => <g key={x} className="botanical-sway">
        <path d={`M45 37 Q${x} 40 ${x} 63 Q${x + 7} 110 ${x - 3} ${end}`} fill="none" stroke={stem} strokeWidth="1.3" />
        {Array.from({ length: 7 }, (_, j) => <Leaf key={j} x={x + (j % 2 ? 3 : -2)} y={49 + (end - 52) * j / 7} angle={j % 2 ? 136 : -136} size={.58} heart pale={(i + j) % 3 === 0} />)}
      </g>)}
      <Leaf x={40} y={41} angle={-35} size={.85} heart pale />
      <Leaf x={52} y={40} angle={30} size={.75} heart />
    </svg>;
  }

  const rubber = type === "rubberplant";
  return <svg viewBox={rubber ? "0 0 100 170" : "0 0 80 112"} className="h-full w-full overflow-visible" aria-hidden="true">
    {defs}
    {rubber ? <>
      <ellipse cx="50" cy="167" rx="28" ry="3" fill="var(--botanical-shadow)" opacity=".35" />
      <g className="botanical-sway">
        <path d="M49 128 Q45 72 52 15 M48 95 Q28 78 24 61 M48 79 Q72 60 73 45" fill="none" stroke={stem} strokeWidth="2.4" />
        {[{x:50,y:39,a:12,s:.9},{x:49,y:57,a:-58,s:1},{x:49,y:74,a:55,s:1.1},{x:46,y:94,a:-65,s:1.1},{x:48,y:111,a:65,s:1.15},{x:24,y:65,a:-26,s:.85},{x:72,y:54,a:30,s:.9}].map((p,i) => <Leaf key={i} x={p.x} y={p.y} angle={p.a} size={p.s} pale={i % 3 === 0} />)}
        <path d="M52 24 Q44 13 54 4 Q58 16 52 24Z" fill="var(--botanical-bud)" />
      </g>
      <path d="M28 126 H72 L68 158 Q50 164 32 158Z" fill="var(--botanical-ceramic)" stroke={dark} />
      <ellipse cx="50" cy="126" rx="22" ry="4" fill="var(--botanical-soil)" stroke="var(--botanical-brass)" />
      <path d="M30 133 H70 M33 156 H67" stroke={brass} strokeWidth="2" />
      {[36,43,50,57,64].map(x => <path key={x} d={`M${x} 136 v16`} stroke="var(--botanical-ceramic-highlight)" strokeWidth=".7" />)}
      <path d="M33 160 H67 L72 165 H28Z" fill={brass} />
    </> : <>
      <ellipse cx="40" cy="109" rx="23" ry="3" fill="var(--botanical-shadow)" opacity=".35" />
      <g className="botanical-sway">
        {[-65,-40,-18,12,35,62].map((angle,i) => <Leaf key={angle} x={40} y={77} angle={angle} size={.95 + (i % 3) * .2} pale={i % 2 === 0} />)}
        {[{x:26,y:28,a:-12},{x:47,y:15,a:8},{x:60,y:34,a:17}].map(p => <g key={p.x}>
          <path d={`M40 79 Q${p.x} 52 ${p.x} ${p.y}`} fill="none" stroke={stem} strokeWidth="1.2" />
          <g transform={`translate(${p.x} ${p.y}) rotate(${p.a})`}>
            <path d="M0 10 Q-16 -3 1 -14 Q12 1 0 10Z" fill="var(--botanical-flower)" stroke="var(--botanical-flower-shadow)" strokeWidth=".6" />
            <path d="M0 7 V-5" stroke="var(--botanical-brass-light)" strokeWidth="2.2" strokeLinecap="round" />
          </g>
        </g>)}
      </g>
      <path d="M20 78 H60 Q58 98 48 103 H32 Q22 98 20 78Z" fill={brass} />
      <ellipse cx="40" cy="78" rx="20" ry="3" fill="var(--botanical-soil)" stroke="var(--botanical-brass)" />
      {[27,34,41,48,55].map(x => <path key={x} d={`M${x} 83 Q${x} 94 ${40 + (x - 40) * .5} 100`} fill="none" stroke="var(--botanical-brass-shadow)" strokeWidth=".8" />)}
      <path d="M32 103 H48 L53 108 H27Z" fill={brass} />
    </>}
  </svg>;
}