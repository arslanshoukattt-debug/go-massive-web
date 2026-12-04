import type { CSSProperties } from "react";
import { services, type ServiceVisualKind } from "../lib/services";

/* Animated process diagram for a service, drawn from its own content:
 * title, three focus areas and three steps. One motif per kind of work.
 * Everything runs on one 9s cycle (3s per item) so the highlighted focus
 * area and step move together. Pure CSS/SVG, no figures or client data. */

const CYCLE = 9;

function Motif({ kind, items }: { kind: ServiceVisualKind; items: string[] }) {
  const chips = (pos: [number, number][], cls = "") =>
    items.map((t, i) => (
      <span key={t} className={`sf-chip ${cls}`} style={{ left: `${pos[i][0]}%`, top: `${pos[i][1]}%`, "--i": i } as CSSProperties}>
        <em>0{i + 1}</em>{t}
      </span>
    ));

  if (kind === "operations") {
    const pts: [number, number][] = [[92, 40], [308, 40], [200, 200]];
    return (
      <>
        <svg viewBox="0 0 400 240" aria-hidden="true">
          <circle cx="200" cy="118" r="62" className="sf-orbit" />
          {pts.map(([x, y], i) => (
            <g key={i}>
              <path id={`sf-op-${i}`} d={`M200 118 L${x} ${y}`} className="sf-wire" />
              <circle r="4" className="sf-packet"><animateMotion dur="3s" begin={`${i}s`} repeatCount="indefinite" path={`M200 118 L${x} ${y}`} /></circle>
            </g>
          ))}
          <circle cx="200" cy="118" r="34" className="sf-hub" />
          <text x="200" y="114" className="sf-hub-text">One</text>
          <text x="200" y="130" className="sf-hub-text">team</text>
        </svg>
        {chips([[23, 16.7], [77, 16.7], [50, 83.3]], "sf-chip--center")}
      </>
    );
  }

  if (kind === "advertising") {
    const ys = [52, 120, 188];
    return (
      <>
        <svg viewBox="0 0 400 240" aria-hidden="true">
          {ys.map((y, i) => (
            <g key={i}>
              <path d={`M196 ${y} L318 ${y}`} className="sf-wire" />
              <circle r="3.5" className="sf-packet"><animateMotion dur="1.6s" begin={`${i * 0.5}s`} repeatCount="indefinite" path={`M196 ${y} L318 ${y}`} /></circle>
              <circle r="3.5" className="sf-packet sf-packet--dim"><animateMotion dur="1.6s" begin={`${i * 0.5 + 0.8}s`} repeatCount="indefinite" path={`M196 ${y} L318 ${y}`} /></circle>
              <rect x="330" y={y - 16} width="46" height="32" rx="8" className="sf-track" />
              <rect x="330" y={y - 16} width="46" height="32" rx="8" className="sf-fill" style={{ "--i": i } as CSSProperties} />
            </g>
          ))}
        </svg>
        {chips([[3, 21.7], [3, 50], [3, 78.3]], "sf-chip--left")}
      </>
    );
  }

  if (kind === "search") {
    return (
      <>
        <div className="sf-search" aria-hidden="true">
          <span className="sf-search-icon" />
          <span className="sf-search-q"><i /><i /><i /></span>
          <span className="sf-caret" />
        </div>
        <div className="sf-results">
          {items.map((t, i) => (
            <span key={t} className="sf-result" style={{ "--i": i } as CSSProperties}>
              <em>0{i + 1}</em>{t}<b aria-hidden="true" />
            </span>
          ))}
        </div>
      </>
    );
  }

  if (kind === "creative") {
    return (
      <div className="sf-layers">
        {items.map((t, i) => (
          <span key={t} className="sf-layer" style={{ "--i": i } as CSSProperties}>
            <span className="sf-layer-text"><em>0{i + 1}</em>{t}</span>
            <span className="sf-layer-art" aria-hidden="true"><i /><i /><i /></span>
          </span>
        ))}
      </div>
    );
  }

  if (kind === "commerce") {
    const ends: [number, number][] = [[250, 48], [250, 120], [250, 192]];
    return (
      <>
        <svg viewBox="0 0 400 240" aria-hidden="true">
          {ends.map(([x, y], i) => {
            const d = `M92 120 C 170 120, 170 ${y}, ${x} ${y}`;
            return (
              <g key={i}>
                <path d={d} className="sf-wire" />
                <circle r="4" className="sf-packet"><animateMotion dur="2.4s" begin={`${i * 0.8}s`} repeatCount="indefinite" path={d} /></circle>
              </g>
            );
          })}
          <rect x="22" y="86" width="70" height="68" rx="18" className="sf-hub" />
          <path d="M42 108 h30 l-3 22 h-24 z M48 108 v-5 a9 9 0 0 1 18 0 v5" className="sf-bag" />
        </svg>
        {chips([[62, 20], [62, 50], [62, 80]], "sf-chip--left")}
      </>
    );
  }

  // retention
  const xs = [70, 200, 330];
  const line = "M30 150 L370 150";
  return (
    <>
      <svg viewBox="0 0 400 240" aria-hidden="true">
        <path d="M370 150 C 370 220, 30 220, 30 150" className="sf-wire sf-wire--loop" />
        <path d={line} className="sf-wire" />
        <g className="sf-mail"><rect x="-11" y="-8" width="22" height="16" rx="3" /><path d="M-11 -8 L0 2 L11 -8" />
          <animateMotion dur={`${CYCLE}s`} repeatCount="indefinite" path="M30 150 L370 150 C 370 220, 30 220, 30 150" keyPoints="0;0.62;1" keyTimes="0;0.85;1" calcMode="linear" />
        </g>
        {xs.map((x, i) => <circle key={i} cx={x} cy="150" r="9" className="sf-moment" style={{ "--i": i } as CSSProperties} />)}
      </svg>
      {chips([[17.5, 36], [50, 36], [82.5, 36]], "sf-chip--center sf-chip--narrow")}
    </>
  );
}

export function ServiceFlow({ slug, compact = false }: { slug: string; compact?: boolean }) {
  const service = services[slug];
  if (!service) return null;
  const items = service.visualItems.slice(0, 3);
  const steps = service.steps.slice(0, 3);
  return (
    <div className={`sf sf--${service.visual}${compact ? " sf--compact" : ""}`} style={{ "--cycle": `${CYCLE}s` } as CSSProperties}>
      <div className="sf-top">
        <span>{service.name}</span>
        <b>{service.visualTitle}</b>
      </div>
      <div className="sf-stage" role="img" aria-label={`${service.name}: ${items.join(", ")}. Process: ${steps.map((s) => s.title).join(", then ")}.`}>
        <Motif kind={service.visual} items={items} />
      </div>
      {!compact && (
        <ol className="sf-steps" aria-hidden="true">
          {steps.map((s, i) => (
            <li key={s.title} style={{ "--i": i } as CSSProperties}>
              <em>0{i + 1}</em>
              <span>{s.title}</span>
              <i className="sf-step-bar" />
            </li>
          ))}
        </ol>
      )}
    </div>
  );
}
