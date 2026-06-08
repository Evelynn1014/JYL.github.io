import type { ReactNode } from "react";
import { Link, NavLink } from "react-router-dom";
import { Github, ArrowUpRight } from "lucide-react";
import { siteMeta } from "@/data/siteContent";

const navItems = [
  { label: "首页", to: "/" },
  { label: "学习体系", to: "/learning-system" },
  { label: "项目与证据", to: "/projects" },
];

export default function SiteLayout({ children }: { children: ReactNode }) {
  return (
    <div className="relative min-h-screen overflow-hidden bg-[#07111f] text-slate-100">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(14,165,233,0.18),_transparent_34%),radial-gradient(circle_at_80%_20%,_rgba(45,212,191,0.16),_transparent_28%),linear-gradient(180deg,_rgba(255,255,255,0.04),_transparent_32%)]" />
      <div className="pointer-events-none absolute inset-0 opacity-40 [background-image:linear-gradient(rgba(148,163,184,0.08)_1px,transparent_1px),linear-gradient(90deg,rgba(148,163,184,0.08)_1px,transparent_1px)] [background-size:56px_56px]" />

      <div className="relative mx-auto flex min-h-screen w-full max-w-7xl flex-col px-4 pb-10 pt-5 sm:px-6 lg:px-8">
        <header className="sticky top-4 z-20 mb-10 rounded-full border border-white/10 bg-slate-950/65 px-4 py-3 backdrop-blur-xl">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <Link to="/" className="flex items-center gap-3">
              <div className="h-10 w-10 rounded-full border border-cyan-400/30 bg-cyan-400/10" />
              <div>
                <p className="text-[11px] uppercase tracking-[0.24em] text-cyan-200/80">LLM Career Page</p>
                <p className="text-sm font-medium text-slate-100">{siteMeta.name}</p>
              </div>
            </Link>

            <nav className="flex items-center gap-2 text-sm text-slate-300">
              {navItems.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  className={({ isActive }) =>
                    `rounded-full px-4 py-2 transition ${isActive ? "bg-white/10 text-white" : "hover:bg-white/5 hover:text-white"}`
                  }
                >
                  {item.label}
                </NavLink>
              ))}
            </nav>

            <a
              href={siteMeta.githubUrl}
              className="inline-flex items-center gap-2 rounded-full border border-white/10 px-4 py-2 text-sm text-slate-200 transition hover:border-cyan-300/40 hover:bg-cyan-300/10"
            >
              <Github size={16} />
              作品入口
              <ArrowUpRight size={14} />
            </a>
          </div>
        </header>

        <main className="flex-1">{children}</main>

        <footer className="mt-16 border-t border-white/10 py-6 text-sm text-slate-400">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
            <p>把学习体系、项目实践和可验证证据组织成可公开展示的技术主页。</p>
            <p>Powered by React + Vite + GitHub Pages</p>
          </div>
        </footer>
      </div>
    </div>
  );
}
