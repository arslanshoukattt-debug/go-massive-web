"use client";
import { useEffect, useRef, useState } from "react";
import { Play } from "lucide-react";

const LOOP = "/media/hero/hero-loop.mp4";
const FILM = "/media/hero/go-massive-film.mp4";
const POSTER = "/media/hero/hero-poster.jpg";

/*
 * Hero film: a silent 8 s loop until the visitor presses play, then the
 * 45 s brand film with sound and controls. The film only downloads on play.
 * Nothing is layered over the footage except the play button, which hides
 * while the film runs. The frame settles from a slight tilt to flat as it
 * scrolls into view; reduced-motion visitors get a flat frame and a poster.
 */
export function HeroFilm() {
  const [playing, setPlaying] = useState(false);
  const frame = useRef<HTMLDivElement>(null);
  const film = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const el = frame.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let raf = 0;
    const update = () => {
      raf = 0;
      const top = el.getBoundingClientRect().top;
      const p = Math.min(1, Math.max(0, 1 - (top - 80) / (window.innerHeight * 0.6)));
      el.style.setProperty("--settle", p.toFixed(3));
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  useEffect(() => {
    if (playing) film.current?.play().catch(() => {});
  }, [playing]);

  return (
    <div className="hero-film-stage">
      <div className="hero-film-orbits" aria-hidden="true"><span /><span /><span /></div>
      <div className="hero-film-tilt" ref={frame}>
      <span className="hero-film-halo" aria-hidden="true" />
      <span className="hero-film-glow" aria-hidden="true" />
      <div className={`hero-film-frame${playing ? " is-playing" : ""}`}>
        {playing ? (
          <video
            ref={film}
            key="film"
            src={FILM}
            poster={POSTER}
            controls
            playsInline
            preload="auto"
            aria-label="Go Massive: how we grow brands on Amazon"
            onEnded={() => setPlaying(false)}
          />
        ) : (
          <>
            {/* A real image paints first and counts as the largest paint; the
                loop plays over it once its first frame is ready. */}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img className="hero-film-poster" src={POSTER} alt="" fetchPriority="high" decoding="async" />
            <video
              key="loop"
              className="hero-film-loop"
              src={LOOP}
              autoPlay
              muted
              loop
              playsInline
              preload="metadata"
              aria-hidden="true"
            />
            <PlayButton onPlay={() => setPlaying(true)} />
          </>
        )}
      </div>
      </div>
    </div>
  );
}

/* Sits on an empty strip of the loop; on phones it shrinks to a compact pill. */
function PlayButton({ onPlay }: { onPlay: () => void }) {
  return (
    <button type="button" className="hero-film-play" onClick={onPlay} aria-label="Watch the film: how we grow brands on Amazon, 45 seconds">
      <span className="hero-film-play-icon" aria-hidden="true">
        <Play size={20} fill="currentColor" />
      </span>
      <span className="hero-film-play-text">
        <strong>How we grow brands on Amazon</strong>
        <small>Watch the film · 45 sec</small>
        <em>Watch the film</em>
      </span>
    </button>
  );
}
