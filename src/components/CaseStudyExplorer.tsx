"use client";

import { useState } from "react";
import { caseStudies } from "../lib/case-studies";
import { WorkCase } from "./WorkCase";

const categories = ["All work", ...Array.from(new Set(caseStudies.map((s) => s.category)))];
const industries = categories.length - 1;

export function CaseStudyExplorer() {
  const [category, setCategory] = useState("All work");
  const studies = category === "All work" ? caseStudies : caseStudies.filter((s) => s.category === category);
  const count = (c: string) => (c === "All work" ? caseStudies.length : caseStudies.filter((s) => s.category === c).length);
  return (
    <>
      <div className="wk-filters" role="group" aria-label="Filter case studies by industry">
        {categories.map((item) => (
          <button key={item} type="button" onClick={() => setCategory(item)} aria-pressed={item === category}>
            {item} <span>{count(item)}</span>
          </button>
        ))}
      </div>
      <p className="wk-count" role="status">
        {studies.length} {studies.length === 1 ? "engagement" : "engagements"}
        {category !== "All work" ? ` in ${category.toLowerCase()}` : ` across ${industries} industries`}
      </p>
      <div className="wk-list" key={category}>
        {studies.map((study, i) => <WorkCase key={study.slug} study={study} index={i} />)}
      </div>
    </>
  );
}
