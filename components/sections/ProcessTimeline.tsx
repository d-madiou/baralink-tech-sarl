"use client";

import { motion, useReducedMotion } from "motion/react";

type ProcessStep = {
  key: string;
  title: string;
  body: string;
};

export function ProcessTimeline({ steps }: { steps: ProcessStep[] }) {
  return (
    <ol className="divide-y divide-white/15 border-y border-white/15">
      {steps.map((step, i) => (
        <li
          key={step.key}
          className="grid grid-cols-[2.5rem_1fr] gap-y-2 py-6 sm:grid-cols-[3rem_1fr] lg:grid-cols-[3rem_32%_1fr] lg:py-8"
        >
          <span
            aria-hidden
            className="row-span-2 pt-1 font-mono text-sm text-cyan lg:row-span-1"
          >
            {String(i + 1).padStart(2, "0")}
          </span>
          <h3 className="pr-4 text-xl leading-snug font-medium tracking-tight">
            {step.title}
          </h3>
          <p className="leading-relaxed text-grey">{step.body}</p>
        </li>
      ))}
    </ol>
  );
}

/** Five offset sheets and a single pen stroke, drawn once on entry. */
export function SignedDocument() {
  const reduced = useReducedMotion();
  return (
    <svg
      aria-hidden
      viewBox="0 0 420 252"
      className="mt-6 w-full max-w-[25rem] self-start text-sky max-lg:hidden"
      fill="none"
      stroke="currentColor"
    >
      <defs>
        <pattern
          id="method-dots"
          width="14"
          height="14"
          patternUnits="userSpaceOnUse"
        >
          <circle
            cx="2"
            cy="2"
            r="1"
            fill="currentColor"
            stroke="none"
            opacity=".38"
          />
        </pattern>
      </defs>
      <rect stroke="none" width="100%" height="100%" fill="url(#method-dots)" />
      <g
        transform="translate(13 133) scale(.91) matrix(.88 -.4 .84 .44 0 0)"
        strokeWidth="1.6"
      >
        {[4, 3, 2, 1, 0].map((i) => (
          <path
            key={i}
            transform={`translate(${i * 10} ${i * 10})`}
            d="M0 0 H215 L245 30 V160 H0 Z"
            fill={i ? "var(--brand-navy)" : "var(--brand-midnight)"}
            stroke={i ? "var(--brand-sky)" : "var(--brand-cyan)"}
            strokeOpacity={1 - i * 0.15}
          />
        ))}
        <path d="M215 0 V30 H245" stroke="var(--brand-cyan)" />
        <path d="M25 30 H95" strokeWidth="6" stroke="var(--brand-cyan)" />
        <path
          d="M25 58 H215 M25 72 H185 M25 86 H142 M124 139 H220"
          opacity=".7"
        />
        <motion.path
          d="M116 133 C146 124 185 83 157 99 C133 113 119 161 152 129 C179 104 150 149 176 127 Q188 113 183 128 Q181 136 218 116"
          strokeWidth="3.5"
          strokeLinecap="round"
          stroke="var(--brand-gold)"
          initial={false}
          animate={{ pathLength: 1 }}
          whileInView={reduced ? undefined : { pathLength: [0, 1] }}
          viewport={{ once: true, amount: 0.6 }}
          transition={{ duration: 1.5, ease: "easeInOut" }}
        />
      </g>
    </svg>
  );
}
