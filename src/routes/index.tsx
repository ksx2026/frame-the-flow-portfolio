import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState, type CSSProperties } from "react";
import { projects, settings } from "../lib/portfolio";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: `${settings.name} — Portfolio` },
      { name: "description", content: `Selected projects by ${settings.name}.` },
      { property: "og:title", content: `${settings.name} — Portfolio` },
      { property: "og:description", content: `Selected projects by ${settings.name}.` },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

// Module-level: the intro plays only on the first load of the homepage, not when navigating back.
let introPlayed = false;

type Phase = "intro" | "unblur" | "done";

function Index() {
  const [src, setSrc] = useState<string | null>(null);
  const [phase, setPhase] = useState<Phase>(introPlayed ? "done" : "intro");
  const { intro, gallery, videos } = settings;

  useEffect(() => {
    const mq = window.matchMedia(`(max-width: ${videos.mobileMaxWidth}px)`);
    const pick = () => setSrc(mq.matches ? videos.mobile : videos.desktop);
    pick();
    mq.addEventListener("change", pick);
    return () => mq.removeEventListener("change", pick);
  }, [videos]);

  useEffect(() => {
    if (phase !== "unblur") return;
    const t = setTimeout(() => setPhase("done"), intro.unblurMs);
    return () => clearTimeout(t);
  }, [phase, intro.unblurMs]);

  const vars = {
    "--slide-ms": `${intro.slideUpMs}ms`,
    "--hold-ms": `${intro.holdMs}ms`,
    "--fade-ms": `${intro.fadeOutMs}ms`,
    "--fade-scale": intro.fadeScale,
    "--loop-s": `${gallery.secondsPerLoop}s`,
    "--cover-h": gallery.coverHeight,
    "--title-w": intro.titleWidth,
    "--gap": gallery.gap,
    "--row-y": gallery.verticalPosition,
    "--gallery-fade-ms": `${gallery.fadeInMs}ms`,
  } as CSSProperties;

  const blurred = phase === "intro";
  // Repeat enough copies so one half is always wider than the screen; the track moves by exactly one half.
  const half = [...projects, ...projects];

  return (
    <main className="portfolio" style={vars}>
      {src && (
        <video
          key={src}
          className="bg-video"
          src={src}
          autoPlay
          muted
          loop
          playsInline
          aria-hidden="true"
          style={{
            filter: `blur(${blurred ? intro.blurPx : 0}px)`,
            transition: `filter ${intro.unblurMs}ms linear`,
          }}
        />
      )}

      {phase === "intro" && (
        <h1
          className="intro-title"
          aria-label={settings.name}
          onAnimationEnd={(e) => {
            if (e.animationName === "intro-fade") {
              introPlayed = true;
              setPhase("unblur");
            }
          }}
        >
          <img src={settings.titleImage} alt="" draggable={false} />
        </h1>
      )}

      {phase === "done" && (
        <nav className="gallery" aria-label="Projects">
          <h1 className="sr-only">{settings.name}</h1>
          <div className="gallery-track">
            {[0, 1].map((copy) =>
              half.map((p, i) => (
                <Link
                  key={`${copy}-${i}`}
                  to="/projects/$slug"
                  params={{ slug: p.slug }}
                  className="gallery-item"
                  aria-hidden={copy === 1 || i >= projects.length ? true : undefined}
                  tabIndex={copy === 1 || i >= projects.length ? -1 : undefined}
                >
                  <img src={p.cover} alt={p.title} draggable={false} />
                </Link>
              )),
            )}
          </div>
        </nav>
      )}
    </main>
  );
}
