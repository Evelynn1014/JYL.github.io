import type { ReactNode } from "react";
import { Link, NavLink } from "react-router-dom";
import { ArrowUpRight, Github } from "lucide-react";
import { siteMeta } from "@/data/siteContent";

const navItems = [
  { label: "首页", to: "/" },
  { label: "学习体系", to: "/learning-system" },
  { label: "项目与证据", to: "/projects" },
];

export default function SiteLayout({ children }: { children: ReactNode }) {
  return (
    <div className="relative min-h-screen overflow-hidden bg-[--bg-main] text-[--text-main]">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(207,161,74,0.16),transparent_34%),radial-gradient(circle_at_84%_12%,rgba(181,74,54,0.15),transparent_24%),radial-gradient(circle_at_50%_100%,rgba(255,255,255,0.04),transparent_45%)]" />
      <div className="noise-overlay pointer-events-none absolute inset-0 opacity-40" />
      <div className="pointer-events-none absolute inset-0 opacity-[0.08] [background-image:linear-gradient(rgba(255,248,234,0.8)_1px,transparent_1px),linear-gradient(90deg,rgba(255,248,234,0.8)_1px,transparent_1px)] [background-size:72px_72px]" />

      <div className="relative mx-auto flex min-h-screen w-full max-w-7xl flex-col px-4 pb-12 pt-5 sm:px-6 lg:px-8">
        <header className="sticky top-4 z-20 mb-10 border border-[--border-soft] bg-[rgba(8,10,15,0.72)] backdrop-blur-xl">
          <div className="grid gap-4 border-b border-[--border-soft] px-5 py-4 lg:grid-cols-[220px_1fr_220px] lg:items-center">
            <div>
              <p className="text-[10px] uppercase tracking-[0.35em] text-[--text-faint]">Issue 2026</p>
              <p className="mt-2 text-xs uppercase tracking-[0.26em] text-[--accent-gold]">Research Dossier</p>
            </div>

            <Link to="/" className="text-center">
              <p className="font-display text-3xl tracking-[0.08em] text-[--text-main] sm:text-4xl">
                {siteMeta.name}
              </p>
              <p className="mt-2 text-[11px] uppercase tracking-[0.28em] text-[--text-faint]">{siteMeta.role}</p>
            </Link>

            <div className="flex items-center justify-start lg:justify-end">
              <a
                href={siteMeta.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 border border-[--border-strong] bg-[--panel-soft] px-4 py-2 text-xs uppercase tracking-[0.2em] text-[--text-main] transition hover:border-[--accent-gold] hover:text-[--accent-gold]"
              >
                <Github size={14} />
                GitHub
                <ArrowUpRight size={14} />
              </a>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 px-5 py-3">
            <nav className="flex flex-wrap items-center gap-2 text-sm text-[--text-muted]">
              {navItems.map((item, index) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  className={({ isActive }) =>
                    `group inline-flex items-center gap-3 border px-3 py-2 text-xs uppercase tracking-[0.2em] transition ${
                      isActive
                        ? "border-[--accent-gold] bg-[--panel-soft] text-[--text-main]"
                        : "border-transparent hover:border-[--border-soft] hover:bg-[--panel-soft] hover:text-[--text-main]"
                    }`
                  }
                >
                  <span className="text-[--text-faint] group-hover:text-[--accent-coral]">{`0${index + 1}`}</span>
                  {item.label}
                </NavLink>
              ))}
            </nav>

            <p className="text-[10px] uppercase tracking-[0.32em] text-[--text-faint]">
              Structured Learning / Public Evidence / Hiring Narrative
            </p>
          </div>
        </header>

        <main className="flex-1">{children}</main>

        <footer className="mt-20 border-t border-[--border-soft] pt-6 text-sm text-[--text-muted]">
          <div className="grid gap-6 md:grid-cols-[1.2fr_0.8fr]">
            <div>
              <p className="text-[10px] uppercase tracking-[0.34em] text-[--accent-gold]">Editorial Note</p>
              <p className="mt-3 max-w-2xl leading-7">
                这个站点不是博客模板，也不是项目罗列页。它把学习结构、项目判断和公开证据压缩成一个招聘方能快速理解的技术档案。
              </p>
            </div>
            <div className="grid gap-2 text-[10px] uppercase tracking-[0.28em] text-[--text-faint] md:justify-items-end">
              <p>Built with React / Vite / Tailwind / Framer Motion</p>
              <p>Designed with a dossier-style frontend system</p>
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
}
