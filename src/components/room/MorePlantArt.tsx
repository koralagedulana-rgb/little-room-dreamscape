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

function IvyLeaf({ x, y, angle, pale }: { x: number; y: number; angle: number; pale: boolean }) {
  return <g transform={`translate(${x} ${y}) rotate(${angle}) scale(.62)`}>
    <path d="M0 0 L-7 -7 L-14 -8 L-10 -17 L-14 -24 L-5 -23 L0 -33 L5 -23 L14 -24 L10 -17 L14 -8 L7 -7Z" fill={pale ? light : green} stroke={dark} strokeWidth=".6" />
    <path d="M0 0 V-28 M0 -10 L-9 -15 M0 -16 L9 -20" stroke="var(--botanical-vein)" fill="none" strokeWidth=".8" />
  </g>;
}

const quadratic = (a: number, b: number, c: number, t: number) =>
  (1 - t) ** 2 * a + 2 * (1 - t) * t * b + t ** 2 * c;

/** Match leaf stems to the exact curved vine beneath them. */
function heartleafVinePoint(x: number, end: number, t: number) {
  const first = t <= 0.35;
  const local = first ? t / 0.35 : (t - 0.35) / 0.65;
  return {
    x: quadratic(first ? 45 : x, first ? x : x + 7, first ? x : x - 3, local),
    y: quadratic(first ? 42 : 63, first ? 45 : 110, first ? 63 : end, local),
  };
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
      {[12, 150, 288].map(x => <circle key={x} cx={x} cy="19" r="2.5" fill={brass} />)}
      <g className="botanical-drift">
        <path d="M12 19 Q81 71 150 19 Q219 71 288 19" fill="none" stroke={stem} strokeWidth="2" />
        {Array.from({ length: 35 }, (_, i) => {
          const x = 22 + i * 7.75;
          const t = ((x - 12) % 138) / 138;
          const y = Math.round((19 + 104 * t * (1 - t)) * 100) / 100;
          return <IvyLeaf key={i} x={x} y={y} angle={i % 2 ? 48 : -48} pale={i % 3 === 0} />;
        })}
        {[{ x: 75, length: 29 }, { x: 215, length: 35 }].map(({ x, length }) => <g key={x}>
          <path d={`M${x} 45 q-8 20 0 ${length}`} fill="none" stroke={stem} />
          {[0, 1, 2, 3].map(i => <Leaf key={i} x={x - 3} y={53 + i * 8} angle={i % 2 ? 125 : -125} size={.38} heart pale={i % 2 === 0} />)}
        </g>)}
      </g>
    </svg>;
  }

  if (type === "heartleaf") {
    const vines = [{ x: 24, end: 124 }, { x: 35, end: 154 }, { x: 53, end: 142 }, { x: 64, end: 114 }];
    return <svg viewBox="0 0 90 162" className="h-full w-full overflow-visible" aria-hidden="true">
      {defs}
      <circle cx="45" cy="3" r="2.5" fill="none" stroke="var(--botanical-brass)" />
      <path d="M45 6 L24 40 M45 6 V40 M45 6 L66 40" stroke="var(--botanical-brass)" fill="none" strokeDasharray="2 1" />
      <path d="M23 40 H67 Q66 59 56 64 H34 Q24 59 23 40Z" fill="var(--botanical-ceramic)" stroke={dark} />
      <ellipse cx="45" cy="40" rx="22" ry="4" fill="var(--botanical-soil)" stroke="var(--botanical-brass)" />
      <path d="M25 45 H65 M32 58 H58" stroke="var(--botanical-brass)" strokeWidth="1.5" />
      {vines.map(({ x, end }, i) => <g key={x} className="botanical-sway" style={{ transformBox: "view-box", transformOrigin: "45px 40px", animationDelay: `${i * -0.8}s` }}>
        <path d={`M45 42 Q${x} 45 ${x} 63 Q${x + 7} 110 ${x - 3} ${end}`} fill="none" stroke={stem} strokeWidth="1.3" />
        {Array.from({ length: 8 }, (_, j) => {
          const point = heartleafVinePoint(x, end, (j + 1) / 9);
          return <Leaf key={j} x={Math.round(point.x * 100) / 100} y={Math.round(point.y * 100) / 100} angle={j % 2 ? 132 : -132} size={.54} heart pale={(i + j) % 3 === 0} />;
        })}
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
      <g className="botanical-sway" style={{ transformBox: "view-box", transformOrigin: "50px 128px" }}>
        <path d="M49 128 Q45 72 52 15 M48 95 Q30 78 27 61 M48 79 Q68 61 70 48" fill="none" stroke={stem} strokeWidth="2.4" />
        {[{x:50,y:39,a:12,s:.86},{x:49,y:58,a:-52,s:.94},{x:49,y:76,a:50,s:1},{x:47,y:96,a:-56,s:1.02},{x:49,y:113,a:56,s:1},{x:27,y:65,a:-30,s:.82},{x:70,y:55,a:28,s:.84}].map((p,i) => <Leaf key={i} x={p.x} y={p.y} angle={p.a} size={p.s} pale={i % 3 === 0} />)}
        <path d="M52 24 Q44 13 54 4 Q58 16 52 24Z" fill="var(--botanical-bud)" />
      </g>
      <path d="M28 126 H72 L68 158 Q50 164 32 158Z" fill="var(--botanical-ceramic)" stroke={dark} />
      <ellipse cx="50" cy="126" rx="22" ry="4" fill="var(--botanical-soil)" stroke="var(--botanical-brass)" />
      <path d="M30 133 H70 M33 156 H67" stroke={brass} strokeWidth="2" />
      {[36,43,50,57,64].map(x => <path key={x} d={`M${x} 136 v16`} stroke="var(--botanical-ceramic-highlight)" strokeWidth=".7" />)}
      <path d="M33 160 H67 L72 165 H28Z" fill={brass} />
    </> : <>
      <ellipse cx="40" cy="109" rx="23" ry="3" fill="var(--botanical-shadow)" opacity=".35" />
      <g className="botanical-sway" style={{ transformBox: "view-box", transformOrigin: "40px 78px" }}>
        {[{x:26,y:30,a:-12},{x:47,y:17,a:8},{x:60,y:36,a:17}].map(p => <path key={p.x} d={`M40 80 Q${p.x} 52 ${p.x} ${p.y}`} fill="none" stroke={stem} strokeWidth="1.2" />)}
        {[-68,-45,-22,16,42,66].map((angle,i) => <Leaf key={angle} x={40} y={77} angle={angle} size={[.82,1,1.18,1.12,.96,.8][i]!} pale={i % 2 === 0} />)}
        {[{x:26,y:30,a:-12},{x:47,y:17,a:8},{x:60,y:36,a:17}].map(p => <g key={p.x} transform={`translate(${p.x} ${p.y}) rotate(${p.a})`}>
          <path d="M0 10 Q-16 -3 1 -14 Q12 1 0 10Z" fill="var(--botanical-flower)" stroke="var(--botanical-flower-shadow)" strokeWidth=".6" />
          <path d="M0 7 V-5" stroke="var(--botanical-brass-light)" strokeWidth="2.2" strokeLinecap="round" />
        </g>)}
      </g>
      <path d="M20 78 H60 Q58 98 48 103 H32 Q22 98 20 78Z" fill={brass} />
      <ellipse cx="40" cy="78" rx="20" ry="3" fill="var(--botanical-soil)" stroke="var(--botanical-brass)" />
      {[27,34,41,48,55].map(x => <path key={x} d={`M${x} 83 Q${x} 94 ${40 + (x - 40) * .5} 100`} fill="none" stroke="var(--botanical-brass-shadow)" strokeWidth=".8" />)}
      <path d="M32 103 H48 L53 108 H27Z" fill={brass} />
    </>}
  </svg>;
}
