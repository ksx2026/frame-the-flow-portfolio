import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { projects, settings } from "../../lib/portfolio";
import { useEffect, useRef, type CSSProperties } from "react";
import { projectMedia } from "../../lib/project-media";

export const Route = createFileRoute("/projects/$slug")({
  loader: ({ params }) => {
    const project = projects.find((p) => p.slug === params.slug);
    if (!project) throw notFound();
    return project;
  },
  head: ({ loaderData }) => ({
    meta: loaderData
      ? [
          { title: loaderData.title },
          { name: "description", content: loaderData.description },
          { property: "og:title", content: loaderData.title },
          { property: "og:description", content: loaderData.description },
          { property: "og:type", content: "article" },
          { name: "twitter:card", content: "summary_large_image" },
        ]
      : [{ title: "Project not found" }, { name: "robots", content: "noindex" }],
  }),
  component: ProjectDetail,
  errorComponent: () => <p className="project-detail p-12">This project didn't load.</p>,
  notFoundComponent: () => (
    <div className="project-detail p-12">
      <p>Project not found.</p>
      <Link to="/" className="underline">Back</Link>
    </div>
  ),
});

function Placeholder({ label }: { label: string }) {
  return <div className="pd-placeholder pd-wide"><span>{label}</span></div>;
}

function ProjectDetail() {
  const project = Route.useLoaderData();
  const slug = project.slug;
  const index = projects.findIndex((p) => p.slug === slug);
  const content = projectMedia[slug] ?? { video: "", images: [] };
  const articleRef = useRef<HTMLElement>(null);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "auto" });
    const root = articleRef.current;
    if (!root || !("IntersectionObserver" in window) || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const targets = Array.from(root.querySelectorAll<HTMLElement>("[data-pd-reveal]"));
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(({ isIntersecting, target }) => {
        if (isIntersecting) {
          target.classList.add("pd-visible");
          observer.unobserve(target);
        }
      });
    }, { threshold: 0.08, rootMargin: "0px 0px -24px 0px" });
    targets.forEach((target) => {
      target.classList.remove("pd-visible");
      target.classList.add("pd-reveal-ready");
      observer.observe(target);
    });
    return () => {
      observer.disconnect();
      targets.forEach((target) => target.classList.remove("pd-visible", "pd-reveal-ready"));
    };
  }, [slug]);

  const style = { "--pd-title-width": settings.topTitle.width } as CSSProperties;
  const count = String(projects.length).padStart(2, "0");
  const previous = projects[(index - 1 + projects.length) % projects.length];
  const next = projects[(index + 1) % projects.length];

  return (
    <main className="project-detail" style={style}>
      <header className="pd-header">
        <Link to="/" className="pd-back">← Back</Link>
        <Link to="/" className="pd-brand" aria-label={`${settings.name} — Home`}>
          <img src={settings.titleImage} alt={settings.name} draggable={false} />
        </Link>
        <span className="pd-counter">{project ? `${String(index + 1).padStart(2, "0")} / ${count}` : ""}</span>
      </header>
      {!project ? (
        <div className="pd-wrap"><h1 className="pd-title">Project not found</h1><Link to="/">← Back to homepage</Link></div>
      ) : (
        <article ref={articleRef} key={slug} className="pd-wrap">
          <div className="pd-intro">
            <div className="pd-label" data-pd-reveal="text">
              {settings.coverLabel.square ? <img className="pd-square" src={settings.coverLabel.square} alt="" /> : <span className="pd-square" aria-hidden="true" />}
              Project {index + 1}
            </div>
            <h1 className="pd-title" data-pd-reveal="text">{project.title}</h1>
            <p className="pd-description" data-pd-reveal="text">{project.description}</p>
          </div>
          <figure className="pd-hero" data-pd-reveal="left">
            <img src={project.cover} alt={`${project.title} — project cover`} />
          </figure>
          <section className="pd-video-section">
            <h2 data-pd-reveal="text">Video</h2>
            <div className="pd-video" data-pd-reveal="up">
              {content.video ? (
                <video src={content.video} controls playsInline preload="metadata" poster={project.cover} />
              ) : (
                <div className="pd-video-placeholder"><span aria-hidden="true">▶</span><p>Video coming soon</p></div>
              )}
            </div>
          </section>
          <section className="pd-gallery-section" aria-label="Project images">
            {content.images.map((item, i) => (
              <figure key={i} className={`pd-gallery-image ${i % 2 ? "pd-image-right" : "pd-image-left"}`} >
                <div className="pd-image-reveal" data-pd-reveal={i % 2 ? "right" : "left"}>
                {item.src ? <img src={item.src} alt={item.label} loading="lazy" /> : <Placeholder label={item.label} />}
                </div>
                <figcaption className="pd-caption" data-pd-reveal="text">{item.label}</figcaption>
              </figure>
            ))}
          </section>
          <nav className="pd-nav" aria-label="Project navigation">
            <Link to="/projects/$slug" params={{ slug: previous.slug }}><span>← Previous</span><strong>{previous.title}</strong></Link>
            <Link to="/">All projects</Link>
            <Link to="/projects/$slug" params={{ slug: next.slug }}><span>Next →</span><strong>{next.title}</strong></Link>
          </nav>
        </article>
      )}
    </main>
  );
}
