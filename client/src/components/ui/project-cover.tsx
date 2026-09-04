import { cn } from "@/lib/utils";
import { hashString, makeRng, Motif, resolveMotif } from "@/lib/project-art";
import { Projects } from "../../types";

/**
 * Generated cover art for a project.
 *
 * Everything is drawn from the design tokens, so a cover retones itself in
 * light and dark without a second asset, costs no network request, and carries
 * no third-party licence.
 */

const W = 800;
const H = 500;

const ink = (a: number) => `hsl(var(--foreground) / ${a})`;
const accent = (a: number) => `hsl(var(--primary) / ${a})`;

type Draw = (r: () => number) => JSX.Element;

/* Fintech, payments, transaction routing. */
const flow: Draw = (r) => {
  const lanes = [150, 250, 350];
  const xs = [140, 270, 400, 530, 660];
  return (
    <g>
      {lanes.map((y, i) => (
        <line key={y} x1={100} y1={y} x2={700} y2={y} stroke={ink(i === 1 ? 0.2 : 0.12)} strokeWidth={1.25} />
      ))}
      {/* Routing between lanes */}
      <path d={`M270 ${lanes[0]} V${lanes[1]}`} stroke={ink(0.14)} strokeWidth={1.25} />
      <path d={`M530 ${lanes[2]} V${lanes[1]}`} stroke={ink(0.14)} strokeWidth={1.25} />
      {lanes.map((y, li) =>
        xs.map((x, xi) => {
          const s = 11 + Math.round(r() * 3);
          const hot = li === 1 && xi === 2;
          return (
            <rect
              key={`${li}-${xi}`}
              x={x - s / 2}
              y={y - s / 2}
              width={s}
              height={s}
              fill={hot ? accent(1) : "hsl(var(--surface))"}
              stroke={hot ? accent(1) : ink(0.3)}
              strokeWidth={1.25}
            />
          );
        }),
      )}
      {/* Settled path */}
      <path
        d={`M140 ${lanes[1]} H400`}
        stroke={accent(1)}
        strokeWidth={2}
        strokeLinecap="round"
      />
      <circle cx={400} cy={lanes[1]} r={26} fill="none" stroke={accent(0.35)} strokeWidth={1.25} />
    </g>
  );
};

/* Laboratory reports, documents, traceability. */
const records: Draw = (r) => (
  <g>
    {[2, 1, 0].map((i) => {
      const x = 210 + i * 26;
      const y = 110 + i * 22;
      const top = i === 0;
      return (
        <g key={i}>
          <rect
            x={x}
            y={y}
            width={380}
            height={280}
            rx={6}
            fill="hsl(var(--surface))"
            stroke={top ? ink(0.3) : ink(0.14)}
            strokeWidth={1.25}
          />
          {top && <rect x={x} y={y} width={3} height={280} fill={accent(1)} />}
          {top &&
            [0, 1, 2, 3, 4].map((line) => (
              <line
                key={line}
                x1={x + 32}
                y1={y + 64 + line * 34}
                x2={x + 32 + (150 + Math.round(r() * 170))}
                y2={y + 64 + line * 34}
                stroke={ink(line === 0 ? 0.4 : 0.16)}
                strokeWidth={line === 0 ? 3 : 2}
                strokeLinecap="round"
              />
            ))}
        </g>
      );
    })}
    <circle cx={556} cy={352} r={22} fill="hsl(var(--surface))" stroke={accent(1)} strokeWidth={1.5} />
    <path d="M546 352 l7 8 l14 -16" fill="none" stroke={accent(1)} strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
  </g>
);

/* Procurement: requests escalating through approval tiers. */
const approval: Draw = (r) => {
  const xs = [150, 320, 490, 660];
  const y = 250;
  return (
    <g>
      <line x1={xs[0]} y1={y} x2={xs[3]} y2={y} stroke={ink(0.16)} strokeWidth={1.25} />
      {/* Requests feeding the chain */}
      {[0, 1, 2].map((i) => {
        const sy = 120 + i * 32;
        return (
          <g key={i}>
            <rect x={92} y={sy - 9} width={18} height={18} fill="none" stroke={ink(0.24)} strokeWidth={1.25} />
            <path d={`M110 ${sy} Q ${xs[0] - 20} ${sy} ${xs[0]} ${y - 26}`} fill="none" stroke={ink(0.14)} strokeWidth={1.25} />
          </g>
        );
      })}
      {xs.map((x, i) => {
        const hot = i === 2;
        const rr = 26 + Math.round(r() * 4);
        return (
          <g key={x}>
            <circle
              cx={x}
              cy={y}
              r={rr}
              fill={hot ? accent(0.12) : "hsl(var(--surface))"}
              stroke={hot ? accent(1) : ink(0.28)}
              strokeWidth={hot ? 2 : 1.25}
            />
            <text
              x={x}
              y={y + 5}
              textAnchor="middle"
              fontFamily="ui-monospace, monospace"
              fontSize={14}
              fill={hot ? accent(1) : ink(0.4)}
            >
              {String(i + 1).padStart(2, "0")}
            </text>
          </g>
        );
      })}
      <path d={`M${xs[2]} ${y + 40} V ${y + 92} H ${xs[3]}`} fill="none" stroke={ink(0.14)} strokeWidth={1.25} />
    </g>
  );
};

/* Healthcare: vitals over a clinical grid. */
const pulse: Draw = (r) => {
  const base = 260;
  let d = `M90 ${base}`;
  let x = 90;
  const steps = 7;
  for (let i = 0; i < steps; i++) {
    const w = (620 - 90) / steps;
    const spike = 70 + r() * 60;
    d += ` h${w * 0.4} l${w * 0.12} -${spike} l${w * 0.12} ${spike * 1.5} l${w * 0.12} -${spike * 0.5} h${w * 0.24}`;
    x += w;
  }
  return (
    <g>
      <line x1={90} y1={base} x2={710} y2={base} stroke={ink(0.12)} strokeWidth={1.25} />
      <path d={d} fill="none" stroke={ink(0.26)} strokeWidth={2} strokeLinejoin="round" strokeLinecap="round" />
      <path d={d} fill="none" stroke={accent(1)} strokeWidth={2.5} strokeLinejoin="round" strokeLinecap="round"
        strokeDasharray="1400" strokeDashoffset="1150" />
      <circle cx={205} cy={base} r={6} fill={accent(1)} />
      {[130, 210, 290, 370].map((y) => (
        <line key={y} x1={640} y1={y} x2={710} y2={y} stroke={ink(0.12)} strokeWidth={1.25} />
      ))}
    </g>
  );
};

/* Version control: branches leaving and merging back. */
const branch: Draw = (r) => {
  const main = 250;
  const dots = [120, 240, 360, 480, 600, 690];
  return (
    <g>
      <line x1={110} y1={main} x2={700} y2={main} stroke={ink(0.22)} strokeWidth={1.5} />
      {/* feature branch above */}
      <path d={`M240 ${main} C 280 ${main}, 280 165, 330 165 H 430 C 480 165, 480 ${main}, 520 ${main}`}
        fill="none" stroke={accent(1)} strokeWidth={2} />
      {[330, 380, 430].map((x) => (
        <circle key={x} cx={x} cy={165} r={8} fill="hsl(var(--surface))" stroke={accent(1)} strokeWidth={2} />
      ))}
      {/* hotfix branch below */}
      <path d={`M400 ${main} C 440 ${main}, 440 350, 490 350 H 545 C 595 350, 595 ${main}, 635 ${main}`}
        fill="none" stroke={ink(0.2)} strokeWidth={1.5} />
      {[490, 545].map((x) => (
        <circle key={x} cx={x} cy={350} r={7} fill="hsl(var(--surface))" stroke={ink(0.3)} strokeWidth={1.5} />
      ))}
      {dots.map((x, i) => (
        <circle key={x} cx={x} cy={main} r={i === dots.length - 1 ? 10 : 8}
          fill={i === dots.length - 1 ? accent(1) : "hsl(var(--surface))"}
          stroke={i === dots.length - 1 ? accent(1) : ink(0.34)} strokeWidth={1.75} />
      ))}
      <line x1={110} y1={main - 60 - Math.round(r() * 10)} x2={110} y2={main + 60} stroke={ink(0.1)} strokeWidth={1.25} />
    </g>
  );
};

/* Equipment servicing: condition dial and scheduled intervals. */
const gauge: Draw = (r) => {
  const cx = 400;
  const cy = 320;
  const arc = (rad: number, from: number, to: number) => {
    const p = (deg: number) => [cx + rad * Math.cos((deg * Math.PI) / 180), cy + rad * Math.sin((deg * Math.PI) / 180)];
    const [x1, y1] = p(from);
    const [x2, y2] = p(to);
    return `M${x1} ${y1} A ${rad} ${rad} 0 0 1 ${x2} ${y2}`;
  };
  const end = -40 - r() * 30;
  return (
    <g>
      <path d={arc(180, 180, 0)} fill="none" stroke={ink(0.14)} strokeWidth={1.5} />
      <path d={arc(150, 180, 0)} fill="none" stroke={ink(0.1)} strokeWidth={1.25} />
      <path d={arc(180, 180, end)} fill="none" stroke={accent(1)} strokeWidth={3} strokeLinecap="round" />
      {Array.from({ length: 13 }).map((_, i) => {
        const deg = 180 + (i * 180) / 12;
        const inner = 158;
        const outer = i % 3 === 0 ? 196 : 186;
        const x1 = cx + inner * Math.cos((deg * Math.PI) / 180);
        const y1 = cy + inner * Math.sin((deg * Math.PI) / 180);
        const x2 = cx + outer * Math.cos((deg * Math.PI) / 180);
        const y2 = cy + outer * Math.sin((deg * Math.PI) / 180);
        return <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke={ink(i % 3 === 0 ? 0.28 : 0.14)} strokeWidth={1.25} />;
      })}
      <line x1={cx} y1={cy} x2={cx + 140 * Math.cos((end * Math.PI) / 180)} y2={cy + 140 * Math.sin((end * Math.PI) / 180)}
        stroke={ink(0.42)} strokeWidth={2} strokeLinecap="round" />
      <circle cx={cx} cy={cy} r={9} fill="hsl(var(--surface))" stroke={ink(0.4)} strokeWidth={2} />
      {[0, 1, 2, 3, 4].map((i) => (
        <rect key={i} x={272 + i * 66} y={402} width={44} height={10} rx={2}
          fill={i === 1 ? accent(1) : ink(0.12)} />
      ))}
    </g>
  );
};

/* Facilities: a floor plate with one unit flagged for service. */
const rooms: Draw = (r) => {
  const cells = [
    { x: 120, y: 110, w: 200, h: 130 },
    { x: 330, y: 110, w: 140, h: 130 },
    { x: 480, y: 110, w: 200, h: 130 },
    { x: 120, y: 300, w: 150, h: 100 },
    { x: 280, y: 300, w: 190, h: 100 },
    { x: 480, y: 300, w: 200, h: 100 },
  ];
  const hot = Math.floor(r() * cells.length);
  return (
    <g>
      <rect x={110} y={100} width={580} height={310} fill="none" stroke={ink(0.2)} strokeWidth={1.5} />
      {/* corridor */}
      <rect x={120} y={250} width={560} height={40} fill={ink(0.05)} stroke={ink(0.1)} strokeWidth={1.25} />
      {cells.map((c, i) => (
        <g key={i}>
          <rect x={c.x} y={c.y} width={c.w} height={c.h}
            fill={i === hot ? accent(0.12) : "hsl(var(--surface))"}
            stroke={i === hot ? accent(1) : ink(0.18)}
            strokeWidth={i === hot ? 2 : 1.25} />
          <line x1={c.x + 14} y1={c.y + 20} x2={c.x + 14 + c.w * 0.4} y2={c.y + 20}
            stroke={ink(0.16)} strokeWidth={2} strokeLinecap="round" />
        </g>
      ))}
      <circle cx={cells[hot].x + cells[hot].w - 22} cy={cells[hot].y + cells[hot].h - 22} r={7} fill={accent(1)} />
    </g>
  );
};

/* Workshop: service bays with one vehicle in progress. */
const bay: Draw = (r) => {
  const bays = [120, 235, 350];
  const hot = 1;
  return (
    <g>
      {bays.map((y, i) => (
        <g key={y}>
          <rect x={110} y={y} width={580} height={95} rx={6}
            fill={i === hot ? accent(0.1) : "hsl(var(--surface))"}
            stroke={i === hot ? accent(1) : ink(0.16)}
            strokeWidth={i === hot ? 2 : 1.25} />
          {/* abstracted vehicle */}
          <g opacity={i === hot ? 1 : 0.45}>
            <path d={`M${180 + i * 12} ${y + 62} h230 l-34 -30 h-150 z`}
              fill="none" stroke={i === hot ? accent(1) : ink(0.3)} strokeWidth={1.75} strokeLinejoin="round" />
            <circle cx={220 + i * 12} cy={y + 68} r={11} fill="none" stroke={i === hot ? accent(1) : ink(0.3)} strokeWidth={1.75} />
            <circle cx={368 + i * 12} cy={y + 68} r={11} fill="none" stroke={i === hot ? accent(1) : ink(0.3)} strokeWidth={1.75} />
          </g>
          {/* job card */}
          <rect x={560} y={y + 24} width={92} height={48} rx={3} fill="none" stroke={ink(0.18)} strokeWidth={1.25} />
          {[0, 1, 2].map((l) => (
            <line key={l} x1={572} y1={y + 38 + l * 12} x2={572 + (28 + Math.round(r() * 40))} y2={y + 38 + l * 12}
              stroke={ink(0.16)} strokeWidth={2} strokeLinecap="round" />
          ))}
        </g>
      ))}
    </g>
  );
};

/* Attendance: a capture frame, encoded identity, and a location fix. */
const scan: Draw = (r) => {
  const bx = 250;
  const by = 120;
  const bw = 300;
  const bh = 260;
  const corner = (x: number, y: number, sx: number, sy: number) =>
    `M${x + 46 * sx} ${y} H${x} V${y + 46 * sy}`;
  return (
    <g>
      <rect x={bx} y={by} width={bw} height={bh} fill="hsl(var(--surface))" stroke={ink(0.1)} strokeWidth={1.25} />
      {[
        [bx, by, 1, 1],
        [bx + bw, by, -1, 1],
        [bx, by + bh, 1, -1],
        [bx + bw, by + bh, -1, -1],
      ].map(([x, y, sx, sy], i) => (
        <path key={i} d={corner(x as number, y as number, sx as number, sy as number)}
          fill="none" stroke={i === 0 ? accent(1) : ink(0.34)} strokeWidth={2.5} strokeLinecap="round" />
      ))}
      {/* encoded identity */}
      {Array.from({ length: 5 }).map((_, row) =>
        Array.from({ length: 5 }).map((__, col) => {
          const v = r();
          const on = v > 0.45;
          const hot = v > 0.93;
          return (
            <rect key={`${row}-${col}`} x={bx + 60 + col * 38} y={by + 56 + row * 38} width={26} height={26}
              fill={hot ? accent(1) : on ? ink(0.32) : "transparent"}
              stroke={on || hot ? "none" : ink(0.1)} strokeWidth={1} />
          );
        }),
      )}
      {/* scan line */}
      <line x1={bx + 12} y1={by + bh / 2} x2={bx + bw - 12} y2={by + bh / 2} stroke={accent(1)} strokeWidth={2} strokeLinecap="round" />
      {/* location fix */}
      <g transform="translate(632 268) scale(1.35)">
        <path d="M0 -34 C 18 -34 28 -20 28 -6 C 28 12 6 30 0 38 C -6 30 -28 12 -28 -6 C -28 -20 -18 -34 0 -34 Z"
          fill="hsl(var(--surface))" stroke={ink(0.34)} strokeWidth={1.5} />
        <circle cx={0} cy={-6} r={8} fill={accent(1)} />
      </g>
      <ellipse cx={632} cy={330} rx={26} ry={6} fill={ink(0.08)} />
    </g>
  );
};

/* Lead generation: a wide capture narrowing to qualified prospects. */
const funnel: Draw = (r) => {
  const dots = Array.from({ length: 26 }).map(() => ({
    x: 190 + r() * 420,
    y: 95 + r() * 90,
    on: r() > 0.62,
  }));
  return (
    <g>
      {dots.map((d, i) => (
        <circle key={i} cx={d.x} cy={d.y} r={d.on ? 5 : 3.5}
          fill={d.on ? accent(1) : ink(0.2)} />
      ))}
      <path d="M200 210 H600 L470 330 V392 H330 V330 Z" fill="hsl(var(--surface))" stroke={ink(0.26)} strokeWidth={1.5} strokeLinejoin="round" />
      <line x1={244} y1={252} x2={556} y2={252} stroke={ink(0.12)} strokeWidth={1.25} />
      <line x1={290} y1={294} x2={510} y2={294} stroke={ink(0.12)} strokeWidth={1.25} />
      <path d="M330 330 H470" stroke={accent(1)} strokeWidth={2.5} strokeLinecap="round" />
      {[0, 1, 2].map((i) => (
        <circle key={i} cx={368 + i * 32} cy={430} r={6} fill={accent(1)} />
      ))}
    </g>
  );
};

const MOTIFS: Record<Motif, Draw> = {
  flow,
  records,
  approval,
  pulse,
  branch,
  gauge,
  rooms,
  bay,
  scan,
  funnel,
};

export function ProjectCover({
  project,
  className,
  showCaption = true,
}: {
  project: Projects;
  className?: string;
  showCaption?: boolean;
}) {
  const { motif, label } = resolveMotif(project);
  const seed = hashString(project.title ?? motif);
  const rng = makeRng(seed);
  const gridId = `cover-grid-${seed.toString(36)}`;

  return (
    <div className={cn("relative overflow-hidden bg-surface", className)}>
      <svg
        viewBox={`0 0 ${W} ${H}`}
        preserveAspectRatio="xMidYMid slice"
        className="h-full w-full"
        role="img"
        aria-label={`${label} — abstract cover illustration for ${project.title}`}
      >
        <defs>
          <pattern id={gridId} width={40} height={40} patternUnits="userSpaceOnUse">
            <path d="M40 0 H0 V40" fill="none" stroke={ink(0.05)} strokeWidth={1} />
          </pattern>
        </defs>
        <rect width={W} height={H} fill="hsl(var(--surface))" />
        <rect width={W} height={H} fill={`url(#${gridId})`} />
        {MOTIFS[motif](rng)}
      </svg>

      {showCaption && (
        <span className="pointer-events-none absolute bottom-3 left-3 rounded border border-hairline bg-background/85 px-2 py-1 font-mono text-eyebrow uppercase text-muted-foreground backdrop-blur">
          {label}
        </span>
      )}
    </div>
  );
}
