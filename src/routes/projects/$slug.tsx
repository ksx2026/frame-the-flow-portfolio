import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { projects } from "../../lib/portfolio";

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
  component: ProjectPage,
  errorComponent: () => <p className="p-12">This project didn't load.</p>,
  notFoundComponent: () => (
    <div className="p-12">
      <p>Project not found.</p>
      <Link to="/" className="underline">Back</Link>
    </div>
  ),
});

function ProjectPage() {
  const project = Route.useLoaderData();
  return (
    <main className="mx-auto min-h-screen max-w-4xl px-6 py-12">
      <Link to="/" className="text-sm text-muted-foreground hover:underline">← Back</Link>
      <h1 className="mt-8 text-4xl font-light">{project.title}</h1>
      <img src={project.cover} alt={project.title} className="mt-8 w-full" />
      <p className="mt-8 text-muted-foreground">{project.description}</p>
    </main>
  );
}
