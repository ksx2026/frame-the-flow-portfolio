import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Alex Morgan — Designer & Developer" },
      { name: "description", content: "Personal portfolio of Alex Morgan, designer and developer." },
      { property: "og:title", content: "Alex Morgan — Designer & Developer" },
      { property: "og:description", content: "Personal portfolio of Alex Morgan, designer and developer." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  const [src, setSrc] = useState<string | null>(null);

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 768px)");
    const pick = () => setSrc(mq.matches ? "/videos/mobile.mp4" : "/videos/desktop.mp4");
    pick();
    mq.addEventListener("change", pick);
    return () => mq.removeEventListener("change", pick);
  }, []);

  return (
    <main className="relative min-h-screen overflow-hidden bg-background text-foreground">
      {src && (
        <video
          key={src}
          className="fixed inset-0 h-full w-full object-cover"
          src={src}
          autoPlay
          muted
          loop
          playsInline
          aria-hidden="true"
        />
      )}
      <div className="fixed inset-0 bg-background/40" />
      <div className="relative z-10 flex min-h-screen flex-col justify-between p-8 sm:p-12">
        <header className="text-sm tracking-widest uppercase">Alex Morgan</header>
        <section>
          <h1 className="text-4xl font-light sm:text-6xl">Designer &amp; Developer</h1>
          <p className="mt-4 max-w-md text-muted-foreground">
            I build simple, thoughtful digital experiences.
          </p>
        </section>
        <footer className="flex gap-6 text-sm">
          <a href="mailto:hello@example.com" className="hover:underline">Email</a>
          <a href="https://github.com" className="hover:underline">GitHub</a>
          <a href="https://linkedin.com" className="hover:underline">LinkedIn</a>
        </footer>
      </div>
    </main>
  );
}
