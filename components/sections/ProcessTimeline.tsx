"use client";

import { motion, useReducedMotion, type Variants } from "motion/react";
import { useLayoutEffect, useRef, useState } from "react";
import {
  ServiceIcon,
  type ServiceIconName,
} from "@/components/brand/ServiceIcon";

export type ProcessStep = {
  key: "discover" | "design" | "build" | "launch" | "support";
  title: string;
  body: string;
};

/** 3D icon per step (Demo, Assessment, Proposal, Build & acceptance, Maintenance). */
const stepIcons = {
  discover: "step-demo",
  design: "step-assessment",
  build: "step-proposal",
  launch: "step-build",
  support: "step-maintenance",
} as const satisfies Record<ProcessStep["key"], ServiceIconName>;

const STEP = 0.32; // seconds between steps (the line takes STEP × count to draw)

const line: Variants = {
  rest: { scaleX: 1 },
  hidden: { scaleX: 0 },
  shown: (count: number) => ({
    scaleX: 1,
    transition: { duration: STEP * count, ease: "easeInOut" },
  }),
};
const card: Variants = {
  rest: { opacity: 1, y: 0 },
  hidden: { opacity: 0, y: 18 },
  shown: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * STEP, duration: 0.6, ease: [0.22, 1, 0.36, 1] },
  }),
};
const ring: Variants = {
  rest: {
    borderColor: "rgba(61,165,244,0.55)",
    boxShadow: "0 0 0 0px rgba(61,165,244,0)",
  },
  hidden: {
    borderColor: "rgba(255,255,255,0.1)",
    boxShadow: "0 0 0 0px rgba(61,165,244,0)",
  },
  shown: (i: number) => ({
    borderColor: "rgba(61,165,244,0.55)",
    boxShadow: [
      "0 0 0 0px rgba(61,165,244,0)",
      "0 0 0 8px rgba(61,165,244,0.28)",
      "0 0 0 0px rgba(61,165,244,0)",
    ],
    transition: { delay: i * STEP + 0.25, duration: 0.9, ease: "easeOut" },
  }),
};

/**
 * Five steps joined by a line that draws itself as the section scrolls into view;
 * each card rises and its icon ring flashes as the line reaches it.
 * Server HTML is the final state; the sequence only plays when the timeline starts
 * below the fold (and never with reduced motion).
 */
export function ProcessTimeline({ steps }: { steps: ProcessStep[] }) {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLOListElement>(null);
  const [armed, setArmed] = useState(false);

  useLayoutEffect(() => {
    const el = ref.current;
    if (!el || reduce) return;
    if (el.getBoundingClientRect().top > window.innerHeight) setArmed(true);
  }, [reduce]);

  return (
    <motion.ol
      key={armed ? "armed" : "static"}
      ref={ref}
      initial={armed ? "hidden" : "rest"}
      whileInView={armed ? "shown" : undefined}
      viewport={{ once: true, margin: "-120px" }}
      className="relative mt-14 grid gap-3 sm:grid-cols-2 lg:mt-40 lg:grid-cols-5"
    >
      {/* connecting line behind the icons (desktop) */}
      <motion.span
        aria-hidden="true"
        variants={line}
        custom={steps.length}
        style={{ originX: 0 }}
        className="absolute top-[2.6rem] right-[10%] left-[10%] hidden h-px bg-linear-to-r from-sky/20 via-sky/70 to-sky/20 lg:block"
      />
      {steps.map((s, i) => (
        <li key={s.key} className="relative">
          <motion.div
            variants={card}
            custom={i}
            className="h-full rounded-2xl border border-white/10 bg-navy/55 p-5 backdrop-blur-md"
          >
            <div className="flex items-center justify-between">
              <motion.span
                variants={ring}
                custom={i}
                className="grid size-11 place-items-center rounded-full border bg-navy"
              >
                <ServiceIcon name={stepIcons[s.key]} className="size-9" />
              </motion.span>
              <span className="font-mono text-xs text-white/50">
                {String(i + 1).padStart(2, "0")}
              </span>
            </div>
            <h3 className="mt-5 text-lg font-semibold text-white">{s.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-white/70">
              {s.body}
            </p>
          </motion.div>
        </li>
      ))}
    </motion.ol>
  );
}
