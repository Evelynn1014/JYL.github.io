import { motion } from "framer-motion";
import { ArrowRight, BookOpenText, BriefcaseBusiness, Sparkles } from "lucide-react";
import { Link } from "react-router-dom";
import SectionHeading from "@/components/SectionHeading";
import SiteLayout from "@/components/SiteLayout";
import { focusItems, heroTags, learningModules, quickFacts, siteMeta } from "@/data/siteContent";

export default function Home() {
  return (
    <SiteLayout>
      <div className="space-y-24 pb-8">
        <section className="grid gap-10 lg:grid-cols-[1.2fr_0.8fr] lg:items-end">
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-white/[0.04] p-8 shadow-2xl shadow-cyan-950/20 sm:p-10"
          >
            <p className="mb-4 text-xs uppercase tracking-[0.32em] text-cyan-200/80">Job Facing Technical Narrative</p>
            <h1 className="max-w-4xl text-4xl font-semibold leading-tight tracking-tight text-white sm:text-5xl lg:text-6xl">
              把大模型学习过程，
              <span className="block text-cyan-300">变成招聘方能快速验证的在线作品。</span>
            </h1>
            <p className="mt-6 max-w-3xl text-base leading-8 text-slate-300/90 sm:text-lg">
              {siteMeta.summary}
            </p>
            <p className="mt-4 max-w-2xl text-sm leading-7 text-slate-400">{siteMeta.target}</p>

            <div className="mt-8 flex flex-wrap gap-3">
              {heroTags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-full border border-cyan-300/15 bg-cyan-300/10 px-4 py-2 text-xs uppercase tracking-[0.18em] text-cyan-100"
                >
                  {tag}
                </span>
              ))}
            </div>

            <div className="mt-10 flex flex-wrap gap-4">
              <Link
                to="/learning-system"
                className="inline-flex items-center gap-2 rounded-full bg-cyan-300 px-5 py-3 text-sm font-medium text-slate-950 transition hover:bg-cyan-200"
              >
                查看学习体系
                <ArrowRight size={16} />
              </Link>
              <Link
                to="/projects"
                className="inline-flex items-center gap-2 rounded-full border border-white/10 px-5 py-3 text-sm text-white transition hover:bg-white/5"
              >
                查看项目与证据
              </Link>
            </div>
          </motion.div>

          <div className="grid gap-4">
            {quickFacts.map((fact, index) => (
              <motion.div
                key={fact.label}
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.1 * index }}
                className="rounded-[1.75rem] border border-white/10 bg-slate-950/55 p-5"
              >
                <p className="text-xs uppercase tracking-[0.24em] text-slate-400">{fact.label}</p>
                <p className="mt-3 text-lg font-medium text-slate-100">{fact.value}</p>
              </motion.div>
            ))}
          </div>
        </section>

        <section className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
          <SectionHeading
            eyebrow="Current Focus"
            title="不是堆名词，而是构建一套可讲清、可落地、可验证的能力结构。"
            description="当前主页的定位不是个人博客，而是求职用的技术说明书。它强调你的学习方法、项目判断和持续投入，而不是零散地展示仓库数量。"
          />
          <div className="grid gap-4 md:grid-cols-3">
            {focusItems.map((item) => (
              <div key={item.title} className="rounded-[1.75rem] border border-white/10 bg-white/[0.03] p-5">
                <p className="text-xs uppercase tracking-[0.24em] text-slate-400">{item.title}</p>
                <p className="mt-3 text-lg font-medium text-white">{item.value}</p>
                <p className="mt-3 text-sm leading-7 text-slate-400">{item.detail}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="space-y-8">
          <SectionHeading
            eyebrow="Capability Map"
            title="当前展示的不是“会用几个框架”，而是完整的大模型学习框架。"
            description="你现在的核心叙事应当围绕五条主线展开：基础原理、训练与对齐、推理与服务、RAG 与 Agent、评测与工程。每一条都需要在后续页面里给出项目和证据。"
          />

          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-5">
            {learningModules.map((module, index) => {
              const icons = [BookOpenText, Sparkles, BriefcaseBusiness, Sparkles, BookOpenText];
              const Icon = icons[index % icons.length];
              return (
                <div
                  key={module.title}
                  className="group rounded-[1.75rem] border border-white/10 bg-slate-950/55 p-5 transition hover:-translate-y-1 hover:border-cyan-300/30 hover:bg-slate-950/70"
                >
                  <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-cyan-300/10 text-cyan-200">
                    <Icon size={18} />
                  </div>
                  <h3 className="mt-5 text-lg font-medium text-white">{module.title}</h3>
                  <p className="mt-3 text-sm leading-7 text-slate-400">{module.description}</p>
                </div>
              );
            })}
          </div>
        </section>
      </div>
    </SiteLayout>
  );
}
