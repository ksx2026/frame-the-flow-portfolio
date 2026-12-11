import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useLayoutEffect, useRef, useState, type CSSProperties } from "react";
import { projects, settings } from "../lib/portfolio";
import { Button } from "@/components/ui/button";
import { usePortfolioInteractions } from "@/components/use-portfolio-interactions";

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
type Project = (typeof projects)[number];
type Open = { project: Project; source: HTMLElement; key: string; state: "measure" | "open" | "closing" };

function Index() {
  const [src, setSrc] = useState<string | null>(null);
  const [phase, setPhase] = useState<Phase>(introPlayed ? "done" : "intro");
  const { intro, gallery, videos, expanded, topTitle } = settings;
  const [open, setOpen] = useState<Open | null>(null);
  const frameRef = useRef<HTMLDivElement>(null);
  const [flip, setFlip] = useState<CSSProperties | null>(null);
  const rootRef = useRef<HTMLElement>(null);
  const { particles, burst } = usePortfolioInteractions(rootRef, Boolean(open));

  // Transform that places the frame's image exactly over the clicked cover.
  const coverTransform = (source: HTMLElement): CSSProperties | null => {
    const frame = frameRef.current;
    const img = frame?.querySelector("img");
    if (!frame || !img) return null;
    const prev = frame.style.transform;
    frame.style.transform = "none";
    const f = frame.getBoundingClientRect();
    const i = img.getBoundingClientRect();
    frame.style.transform = prev;
    const c = source.getBoundingClientRect();
    const ox = i.left - f.left + i.width / 2;
    const oy = i.top - f.top + i.height / 2;
    const dx = c.left + c.width / 2 - (i.left + i.width / 2);
    const dy = c.top + c.height / 2 - (i.top + i.height / 2);
    return { transformOrigin: `${ox}px ${oy}px`, transform: `translate(${dx}px, ${dy}px) scale(${c.width / i.width})` };
  };

  useLayoutEffect(() => {
    if (open?.state !== "measure") return;
    setFlip(coverTransform(open.source));
    // Two frames so the small starting position paints before growing.
    const id = requestAnimationFrame(() =>
      requestAnimationFrame(() => setOpen((o) => (o ? { ...o, state: "open" } : o))),
    );
    return () => cancelAnimationFrame(id);
  }, [open]);

  const close = () => {
    if (!open || open.state === "closing") return;
    setFlip(coverTransform(open.source));
    setOpen({ ...open, state: "closing" });
  };

  useEffect(() => {
    if (open?.state !== "closing") return;
    const t = setTimeout(() => {
      setOpen(null);
      setFlip(null);
    }, expanded.openMs);
    return () => clearTimeout(t);
  }, [open, expanded.openMs]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && close();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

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
    "--cover-size": gallery.coverSize,
    "--cover-radius": gallery.coverRadius,
    "--cover-edge": gallery.coverEdgeSoftness,
    "--label-size": settings.coverLabel.fontSize,
    "--label-offset": settings.coverLabel.offset,
    "--cover-blur": `${gallery.coverBlurPx}px`,
    "--shy-blur": `${settings.interactions.shyBlurPx}px`,
    "--shy-scale": settings.interactions.shyScale,
    "--frame-w": expanded.frameWidth,
    "--frame-r": expanded.frameRadius,
    "--image-r": expanded.imageRadius,
    "--open-ms": `${expanded.openMs}ms`,
    "--title-w": intro.titleWidth,
    "--gap": gallery.gap,
    "--loop-gap": gallery.loopGap,
    "--top-title-w": topTitle.width,
    "--top-title-y": topTitle.top,
    "--top-title-ms": `${topTitle.fadeInMs}ms`,
    "--row-y": gallery.verticalPosition,
    "--gallery-fade-ms": `${gallery.fadeInMs}ms`,
  } as CSSProperties;

  const blurred = phase === "intro";
  // Repeat enough copies so one half is always wider than the screen; the track moves by exactly one half.
  const half = [...projects, ...projects];

  return (
    <main ref={rootRef} className="portfolio" style={vars}>
      <div ref={particles} className="cursor-particles" aria-hidden="true" />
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

      {phase !== "intro" && (
        <img className="top-title" src={settings.titleImage} alt="" aria-hidden="true" draggable={false} />
      )}

      {phase === "done" && (
        <nav className="gallery" aria-label="Projects">
          <h1 className="sr-only">{settings.name}</h1>
          <div className={`gallery-track${open ? " is-paused" : ""}`}>
            {[0, 1].map((copy) =>
              half.map((p, i) => {
                const key = `${copy}-${i}`;
                const hidden = copy === 1 || i >= projects.length;
                return (
                  <Button
                    variant="artwork"
                    key={key}
                    type="button"
                    className={`gallery-item${i % projects.length === projects.length - 1 ? " is-loop-end" : ""}${open?.key === key ? " is-source" : ""}`}
                    aria-hidden={hidden ? true : undefined}
                    tabIndex={hidden ? -1 : undefined}
                    aria-label={`Open ${p.title}`}
                    onClick={(e) => {
                      if (open) return;
                      const bounds = e.currentTarget.getBoundingClientRect();
                      burst(e.detail === 0 ? bounds.left + bounds.width / 2 : e.clientX, e.detail === 0 ? bounds.top + bounds.height / 2 : e.clientY);
                      setOpen({ project: p, source: e.currentTarget, key, state: "measure" });
                    }}
                  >
                    <span className="cover-label" aria-hidden="true">
                      {settings.coverLabel.square ? (
                        <img className="cover-square" src={settings.coverLabel.square} alt="" draggable={false} />
                      ) : (
                        <span className="cover-square" />
                      )}
                      Project {(i % projects.length) + 1}
                    </span>
                    <span className="cover-media">
                      <img src={p.cover} alt="" draggable={false} />
                    </span>
                  </Button>
                );
              }),
            )}
          </div>
        </nav>
      )}

      {open && (
        <div className="expand-backdrop" onClick={close}>
          <div
            ref={frameRef}
            role="dialog"
            aria-modal="true"
            aria-label={open.project.title}
            className={`expand-frame${open.state === "open" ? "" : " is-small"}`}
            style={
              open.state === "open"
                ? { transformOrigin: flip?.transformOrigin }
                : { ...flip, transition: open.state === "measure" ? "none" : undefined, visibility: flip ? undefined : "hidden" }
            }
            onClick={(e) => e.stopPropagation()}
          >
            <img src={open.project.cover} alt={open.project.title} />
            <div className="expand-text">
              <h2>{open.project.title}</h2>
              <p>{open.project.description}</p>
              <Link to="/projects/$slug" params={{ slug: open.project.slug }}>
                View Project
              </Link>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
