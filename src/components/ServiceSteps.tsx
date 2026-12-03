"use client";
import type { ReactNode } from "react";
import { Route, Search, TrendingUp } from "lucide-react";
import { StageEngine } from "./StageEngine";

/* A service's three steps on the growth-engine chart. */
const icons = [Search, Route, TrendingUp];

export function ServiceSteps({ name, title, steps }: { name: string; title: ReactNode; steps: { title: string; copy: string }[] }) {
  return (
    <StageEngine
      eyebrow="The way forward"
      title={title}
      intro="We review the setup, agree the priorities and measure the work against your business goals."
      cta={{ href: "/growth-audit", label: "Get your growth plan" }}
      chartTitle={`How we run ${name}`}
      ariaLabel={`${name} steps`}
      srText={`Illustration: the work builds through three steps. ${steps.map((s) => s.title).join(", then ")}.`}
      stages={steps.slice(0, 3).map((s, i) => ({
        icon: icons[i],
        name: s.title,
        short: s.title,
        tab: `Step ${i + 1}`,
        label: `Step 0${i + 1}`,
        outcome: s.title,
        note: "",
        copy: s.copy,
      }))}
    />
  );
}
