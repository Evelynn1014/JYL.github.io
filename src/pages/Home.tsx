import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import SiteLayout from "@/components/SiteLayout";
import { evidenceItems, focusItems, projectMappings, quickFacts, siteMeta } from "@/data/siteContent";

const featuredProjects = projectMappings.slice(0, 3);
const featuredEvidence = evidenceItems.slice(0, 3);

export default function Home() {
  return (
    <SiteLayout>
      <div className="space-y-14 pb-8">
        <section className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            className="dossier-panel px-6 py-7 sm:px-8"
          >
            <p className="eyebrow">首页</p>
            <h1 className="mt-4 max-w-4xl text-4xl font-semibold tracking-tight text-[--text-main] sm:text-5xl">
              大模型方向学习与项目整理
            </h1>
            <p className="mt-5 max-w-3xl text-base leading-8 text-[--text-muted]">{siteMeta.summary}</p>
            <p className="mt-3 text-sm leading-7 text-[--text-faint]">{siteMeta.target}</p>

            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                to="/projects"
                className="inline-flex items-center gap-2 rounded-xl bg-[--accent-gold] px-5 py-3 text-sm font-medium text-white transition hover:opacity-90"
              >
                查看项目与证据
                <ArrowRight size={16} />
              </Link>
              <Link
                to="/learning-system"
                className="inline-flex items-center gap-2 rounded-xl border border-[--border-strong] px-5 py-3 text-sm text-[--text-main] transition hover:bg-[--panel-soft]"
              >
                查看学习体系
              </Link>
            </div>
          </motion.div>

          <div className="grid gap-4 sm:grid-cols-2">
            {quickFacts.map((fact) => (
              <div key={fact.label} className="dossier-panel px-5 py-5">
                <p className="text-sm text-[--text-faint]">{fact.label}</p>
                <p className="mt-3 text-lg font-medium text-[--text-main]">{fact.value}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="grid gap-4 lg:grid-cols-3">
          {focusItems.map((item) => (
            <div key={item.title} className="dossier-panel px-5 py-5">
              <p className="eyebrow">{item.title}</p>
              <h2 className="mt-3 text-2xl font-semibold text-[--text-main]">{item.value}</h2>
              <p className="mt-3 text-sm leading-7 text-[--text-muted]">{item.detail}</p>
            </div>
          ))}
        </section>

        <section className="grid gap-6 lg:grid-cols-[1fr_1fr]">
          <div className="dossier-panel px-6 py-6">
            <div className="flex items-center justify-between gap-4">
              <div>
                <p className="eyebrow">代表项目</p>
                <h2 className="mt-3 text-2xl font-semibold text-[--text-main]">当前重点在看的仓库</h2>
              </div>
              <Link to="/projects" className="text-sm text-[--accent-gold]">
                查看全部
              </Link>
            </div>

            <div className="mt-5 space-y-4">
              {featuredProjects.map((project) => (
                <a
                  key={project.name}
                  href={project.repoUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="block rounded-xl border border-[--border-soft] px-4 py-4 transition hover:bg-[--panel-soft]"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <h3 className="text-lg font-medium text-[--text-main]">{project.name}</h3>
                      <p className="mt-2 text-sm text-[--text-faint]">{project.chapter}</p>
                    </div>
                  </div>
                  <p className="mt-3 text-sm leading-7 text-[--text-muted]">{project.recommendation}</p>
                </a>
              ))}
            </div>
          </div>

          <div className="dossier-panel px-6 py-6">
            <div className="flex items-center justify-between gap-4">
              <div>
                <p className="eyebrow">公开输出</p>
                <h2 className="mt-3 text-2xl font-semibold text-[--text-main]">可以直接查看的内容</h2>
              </div>
              <Link to="/projects" className="text-sm text-[--accent-gold]">
                查看全部
              </Link>
            </div>

            <div className="mt-5 space-y-4">
              {featuredEvidence.map((item) => (
                <a
                  key={item.title}
                  href={item.href}
                  className="block rounded-xl border border-[--border-soft] px-4 py-4 transition hover:bg-[--panel-soft]"
                >
                  <p className="text-sm text-[--text-faint]">{item.type}</p>
                  <h3 className="mt-2 text-lg font-medium text-[--text-main]">{item.title}</h3>
                  <p className="mt-3 text-sm leading-7 text-[--text-muted]">{item.description}</p>
                </a>
              ))}
            </div>
          </div>
        </section>
      </div>
    </SiteLayout>
  );
}
