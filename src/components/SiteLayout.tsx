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
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(96,165,250,0.12),transparent_26%)]" />

      <div className="relative mx-auto flex min-h-screen w-full max-w-7xl flex-col px-4 pb-12 pt-5 sm:px-6 lg:px-8">
        <header className="sticky top-4 z-20 mb-10 rounded-2xl border border-[--border-soft] bg-[rgba(15,23,42,0.82)] backdrop-blur-xl">
          <div className="grid gap-4 border-b border-[--border-soft] px-5 py-4 lg:grid-cols-[220px_1fr_220px] lg:items-center">
            <div>
              <p className="text-[10px] uppercase tracking-[0.24em] text-[--text-faint]">LLM Career Page</p>
              <p className="mt-2 text-sm text-[--text-muted]">个人技术主页</p>
            </div>

            <Link to="/" className="text-center">
              <p className="font-display text-3xl text-[--text-main] sm:text-4xl">
                {siteMeta.name}
              </p>
              <p className="mt-2 text-sm text-[--text-faint]">{siteMeta.role}</p>
            </Link>

            <div className="flex items-center justify-start lg:justify-end">
              <a
                href={siteMeta.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-[--border-strong] bg-[--panel-soft] px-4 py-2 text-sm text-[--text-main] transition hover:border-[--accent-gold] hover:text-[--accent-gold]"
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
                    `group inline-flex items-center gap-3 rounded-xl border px-3 py-2 text-sm transition ${
                      isActive
                        ? "border-[--accent-gold] bg-[--panel-soft] text-[--text-main]"
                        : "border-transparent hover:border-[--border-soft] hover:bg-[--panel-soft] hover:text-[--text-main]"
                    }`
                  }
                >
                  <span className="text-[--text-faint] group-hover:text-[--accent-coral]">{index + 1}</span>
                  {item.label}
                </NavLink>
              ))}
            </nav>

            <p className="text-sm text-[--text-faint]">学习路线、项目与公开证据</p>
          </div>
        </header>

        <main className="flex-1">{children}</main>

        <footer className="mt-20 border-t border-[--border-soft] pt-6 text-sm text-[--text-muted]">
          <div className="grid gap-6 md:grid-cols-[1.2fr_0.8fr]">
            <div>
              <p className="max-w-2xl leading-7">这是一份面向求职展示的个人技术主页，重点展示学习方向、项目选择和可验证的输出。</p>
            </div>
            <div className="grid gap-2 text-sm text-[--text-faint] md:justify-items-end">
              <p>React / Vite / Tailwind / Framer Motion</p>
              <p>GitHub Pages</p>
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
}
