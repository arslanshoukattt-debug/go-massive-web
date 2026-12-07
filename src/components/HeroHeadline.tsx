"use client";
import { RotatingWord } from "./RotatingWord";

export function HeroHeadline({ kicker }: { kicker?: string }) {

  return (
    <div className="hero-headline">
      <h1>
        {kicker && <span className="hero-film-label hero-h1-kicker">{kicker}</span>}
        BUILD GROWTH
        <br />
        THAT’S
        <br />
        <span className="hero-flip-line">
          <span className="sr-only">Predictable.</span>
          <RotatingWord
            words={["Predictable", "Repeatable", "Scalable", "Profitable"]}

            interval={3500}
          />
        </span>
      </h1>

    </div>
  );
}
