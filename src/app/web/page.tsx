import { readdirSync, statSync } from "node:fs";
import { join } from "node:path";
import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Web Projects",
  description: "Archived websites you can browse directly from my portfolio.",
};

export default function WebProjectsPage() {
  const directory = join(process.cwd(), "public", "web");
  const sites = readdirSync(directory, { withFileTypes: true })
    .filter((entry) => entry.isDirectory())
    .map((entry) => entry.name)
    .filter((name) => statSync(join(directory, name, "index.html"), { throwIfNoEntry: false })?.isFile())
    .sort((left, right) => left.localeCompare(right, "en"));

  return (
    <main className="space-y-8">
      <header className="space-y-4">
        <Link href="/#projects" className="text-sm underline underline-offset-4">
          ← All projects
        </Link>
        <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">Web Projects</h1>
      </header>
      {sites.length === 0 ? (
        <p className="muted">The archive is empty for now.</p>
      ) : (
        <ul className="space-y-3">
          {sites.map((site) => (
            <li key={site}>
              <a
                href={`/web/${encodeURIComponent(site)}/index.html`}
                className="flex items-center justify-between gap-4 rounded-xl border p-4 font-medium capitalize hover:bg-muted"
              >
                {site.replaceAll(/[-_]+/g, " ")}
                <span aria-hidden="true">→</span>
              </a>
            </li>
          ))}
        </ul>
      )}
    </main>
  );
}
