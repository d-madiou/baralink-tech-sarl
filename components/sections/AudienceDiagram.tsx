import { Lightbulb, PanelsTopLeft, Rocket } from "lucide-react";
import type { AudienceSlug } from "@/lib/site";

function Trace({ d }: { d: string }) {
  return (
    <g fill="none" stroke="var(--brand-sky)">
      <path d={d} opacity=".55" />
      <path
        d={d}
        stroke="var(--brand-cyan)"
        strokeWidth="2"
        strokeLinecap="round"
        pathLength="100"
        strokeDasharray="10 110"
        className="motion-safe:animate-[audience-flow_3.5s_linear_infinite]"
      />
    </g>
  );
}

function Node({
  x,
  y,
  text,
  width = 132,
}: {
  x: number;
  y: number;
  text: string;
  width?: number;
}) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <rect
        x={-width / 2}
        y="-21"
        width={width}
        height="42"
        rx="21"
        fill="var(--brand-midnight)"
        stroke="var(--brand-sky)"
        className="drop-shadow-[0_0_9px_color-mix(in_srgb,var(--brand-sky)_30%,transparent)]"
      />
      <text y="6">{text}</text>
    </g>
  );
}

export function AudienceDiagram({
  slug,
  labels,
}: {
  slug: AudienceSlug;
  labels: string[];
}) {
  return (
    <svg
      viewBox="0 0 600 320"
      role="img"
      aria-label={labels.join(", ")}
      textAnchor="middle"
      fontSize="17"
      fill="currentColor"
      className="block w-full bg-[radial-gradient(ellipse_at_center,var(--brand-midnight),transparent_70%)]"
    >
      {slug === "enterprises" && (
        <>
          {[60, 160, 260].map((y, i) => (
            <g key={y}>
              <Trace d={`M166 ${y} H205 V160 H248 M352 160 H395 V${y} H434`} />
              <Node x={100} y={y} text={labels[i]} />
              <Node x={500} y={y} text={labels[i + 3]} />
            </g>
          ))}
          <g className="drop-shadow-[0_0_18px_var(--brand-sky)]">
            {[
              "var(--brand-midnight)",
              "var(--brand-sky)",
              "var(--brand-cyan)",
            ].map((fill, i) => (
              <g key={fill} transform={`translate(300 ${177 - i * 19})`}>
                <path
                  d="M-50 0 L0 -24 L50 0 V8 L0 32 L-50 8Z"
                  fill="var(--brand-midnight)"
                  stroke="var(--brand-sky)"
                />
                <path
                  d="M-50 0 L0 -24 L50 0 L0 24Z"
                  fill={fill}
                  stroke="var(--brand-cyan)"
                />
              </g>
            ))}
          </g>
        </>
      )}
      {slug === "agencies" && (
        <>
          <Trace d="M186 73 H414" />
          <Trace d="M120 94 V170 H300 V209 M120 170 V209 M300 170 H480 V209" />
          <Node x={120} y={73} width={158} text={labels[0]} />
          <Node x={480} y={73} width={158} text={labels[1]} />
          <rect
            x="25"
            y="190"
            width="550"
            height="105"
            rx="12"
            stroke="var(--brand-sky)"
            strokeOpacity=".5"
            fill="var(--brand-navy)"
          />
          <text x="300" y="217" fill="var(--brand-cyan)">
            BaraLink
          </text>
          {labels.slice(2).map((text, i) => (
            <Node
              key={text}
              x={120 + i * 180}
              y={254}
              width={168}
              text={text}
            />
          ))}
        </>
      )}
      {slug === "smes" && (
        <>
          {labels.slice(0, 3).map((text, i) => (
            <g key={text}>
              <Trace d={`M175 ${74 + i * 86} H230 V160 H295`} />
              <Node text={text} x={110} y={74 + i * 86} width={150} />
            </g>
          ))}
          <rect
            x={295}
            y={52}
            width={260}
            height={216}
            rx={12}
            fill="var(--brand-midnight)"
            stroke="var(--brand-sky)"
          />
          <text x={425} y={96}>
            {labels[3]}
          </text>
          {[38, 65, 52, 88, 68, 102, 119].map((height, i) => (
            <rect
              key={i}
              x={326 + i * 30}
              y={238 - height}
              width={18}
              height={height}
              rx={3}
              fill={i === 6 ? "var(--brand-gold)" : "var(--brand-sky)"}
            />
          ))}
        </>
      )}
      {slug === "individuals" && (
        <>
          <Trace d="M100 185 V134 H300 V83 H500" />
          {[Lightbulb, PanelsTopLeft, Rocket].map((Icon, i) => (
            <g
              key={i}
              transform={`translate(${100 + 200 * i} ${185 - 51 * i})`}
            >
              <circle
                r={40}
                stroke="var(--brand-sky)"
                fill="var(--brand-midnight)"
                className="drop-shadow-[0_0_15px_var(--brand-midnight)]"
              />
              <Icon
                x={-18}
                y={-18}
                size={36}
                strokeWidth={1.5}
                color={i === 2 ? "var(--brand-gold)" : "var(--brand-cyan)"}
              />
              <text y={75}>{labels[i]}</text>
            </g>
          ))}
        </>
      )}
    </svg>
  );
}
