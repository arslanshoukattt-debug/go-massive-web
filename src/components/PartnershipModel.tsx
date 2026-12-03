"use client";
import { Megaphone, Search, TrendingUp } from "lucide-react";
import { StageEngine } from "./StageEngine";

/* Section 02, the growth engine. Wording is the growth engine's. */
const stages = [
  { icon: Search, name: "Find the headroom", short: "Headroom", outcome: "Know where to grow.", copy: "We start with your margins, market and account. Then we put effort where it can make a commercial difference.", work: ["Research", "Strategy", "Operations"], note: "A clear plan. A stronger foundation." },
  { icon: Megaphone, name: "Build the demand", short: "Demand", outcome: "Give buyers a reason.", copy: "A sharper offer, stronger creative and focused campaigns turn your products into a more compelling choice.", work: ["Creative", "Advertising"], note: "The right message. The right audience." },
  { icon: TrendingUp, name: "Grow the profit", short: "Profit", outcome: "Make the gains count.", copy: "We test, improve and expand what earns its place. Reporting and automation keep the team focused on the decisions that matter.", work: ["Automation", "Optimisation", "Scale"], note: "Better decisions. Repeatable progress." },
];

export function PartnershipModel() {
  return (
    <StageEngine
      eyebrow="The Growth Engine"
      title={<>BUILT TO GROW.<br /><span>ALIGNED TO PROFIT.</span></>}
      intro="Find the opportunity. Build demand. Improve the return. We bring the work together, with a stake in how your business grows."
      cta={{ href: "/growth-audit", label: "Find out if we’re a fit" }}
      chartTitle="The Go Massive growth engine"
      ariaLabel="Growth engine stages"
      srText="Illustration: growth builds through three stages. Find the headroom, build the demand, then grow the profit."
      stages={stages}
      align={<><span>One team. The whole picture.</span> Soft fees keep the work moving. <strong>Profit share keeps us invested.</strong></>}
    />
  );
}
