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
        <section className="grid gap-8 lg:grid-cols-[1.2fr_0.8fr]">
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            className="dossier-panel overflow-hidden px-7 py-8 sm:px-10 sm:py-12"
          >
            <div className="grid gap-10 lg:grid-cols-[120px_1fr]">
              <div className="flex lg:justify-center">
                <div className="border border-[--border-soft] px-3 py-4 text-[10px] uppercase tracking-[0.35em] text-[--text-faint] lg:[writing-mode:vertical-rl]">
                  LLM Career Narrative
                </div>
              </div>

              <div>
                <p className="eyebrow mb-5">Public Technical Identity</p>
                <h1 className="max-w-4xl text-5xl font-semibold leading-[0.92] tracking-[-0.05em] text-[--text-main] sm:text-6xl lg:text-7xl">
                  把大模型学习过程，
                  <span className="mt-2 block text-[--accent-gold]">做成一份招聘方愿意停下来看的公开档案。</span>
                </h1>
                <div className="meta-rule mt-7" />
                <p className="mt-7 max-w-3xl text-base leading-8 text-[--text-muted] sm:text-lg">
                  {siteMeta.summary}
                </p>
                <p className="mt-4 max-w-2xl text-sm leading-7 text-[--text-faint]">{siteMeta.target}</p>

                <div className="mt-8 flex flex-wrap gap-3">
                  {heroTags.map((tag) => (
                    <span
                      key={tag}
                      className="border border-[--border-soft] bg-[--panel-soft] px-3 py-2 text-[11px] uppercase tracking-[0.22em] text-[--accent-ice]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="mt-10 flex flex-wrap gap-4">
                  <Link
                    to="/learning-system"
                    className="inline-flex items-center gap-2 border border-[--accent-gold] bg-[--accent-gold] px-5 py-3 text-sm font-medium text-[#1a1208] transition hover:translate-x-1 hover:bg-[#e6c380]"
                  >
                    查看学习体系
                    <ArrowRight size={16} />
                  </Link>
                  <Link
                    to="/projects"
                    className="inline-flex items-center gap-2 border border-[--border-strong] px-5 py-3 text-sm text-[--text-main] transition hover:border-[--accent-coral] hover:text-[--accent-coral]"
                  >
                    查看项目与证据
                  </Link>
                </div>
              </div>
            </div>
          </motion.div>

          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-1">
            <div className="dossier-panel px-5 py-6">
              <p className="eyebrow">Profile</p>
              <p className="mt-4 font-display text-3xl leading-none text-[--text-main]">从学习者到可验证候选人</p>
              <p className="mt-4 text-sm leading-7 text-[--text-muted]">
                主页的使命不是展示“我关注了哪些领域”，而是把学习树、项目映射和执行证据收束成一个清晰的招聘叙事。
              </p>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1">
              {quickFacts.map((fact, index) => (
                <motion.div
                  key={fact.label}
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.08 * index }}
                  className="dossier-panel px-5 py-5"
                >
                  <p className="text-[10px] uppercase tracking-[0.28em] text-[--text-faint]">{fact.label}</p>
                  <p className="mt-3 text-lg font-medium text-[--text-main]">{fact.value}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        <section className="grid gap-8 xl:grid-cols-[1.05fr_0.95fr]">
          <div className="dossier-panel px-7 py-8 sm:px-8">
            <SectionHeading
              eyebrow="Current Focus"
              title="不是堆名词，而是让每一块能力都带着完成标准。"
              description="当前主页的重点不是做“懂很多术语”的人设，而是明确你的学习方法：P0 先打穿，项目挂章节，证据对外公开。这样招聘方看到的不是兴趣列表，而是判断力。"
            />
          </div>

          <div className="grid gap-4">
            {focusItems.map((item, index) => (
              <div
                key={item.title}
                className={`dossier-panel px-5 py-5 ${index === 1 ? "translate-x-0 xl:translate-x-8" : ""}`}
              >
                <div className="flex items-start justify-between gap-4">
                  <p className="text-[10px] uppercase tracking-[0.28em] text-[--text-faint]">{item.title}</p>
                  <span className="text-sm text-[--accent-coral]">{`0${index + 1}`}</span>
                </div>
                <p className="mt-4 font-display text-3xl leading-none text-[--text-main]">{item.value}</p>
                <p className="mt-4 text-sm leading-7 text-[--text-muted]">{item.detail}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="space-y-8">
          <SectionHeading
            eyebrow="Capability Map"
            title="当前展示的不是“会用几个框架”，而是一整套大模型学习框架。"
            description="主页用五条主线组织内容：基础原理、训练与对齐、推理与服务、RAG 与 Agent、评测与工程。接下来的页面分别负责证明这五条线不是空话。"
          />

          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-6">
            {learningModules.map((module, index) => {
              const icons = [BookOpenText, Sparkles, BriefcaseBusiness, Sparkles, BookOpenText];
              const Icon = icons[index % icons.length];
              const spanClass = index === 0 ? "md:col-span-2 xl:col-span-2" : "xl:col-span-1";
              return (
                <div key={module.title} className={`dossier-panel px-5 py-6 ${spanClass}`}>
                  <div className="flex items-center justify-between gap-4">
                    <div className="flex h-11 w-11 items-center justify-center border border-[--border-soft] bg-[--panel-soft] text-[--accent-gold]">
                      <Icon size={18} />
                    </div>
                    <span className="text-[10px] uppercase tracking-[0.28em] text-[--text-faint]">{`0${index + 1}`}</span>
                  </div>
                  <h3 className="mt-12 text-2xl font-semibold leading-tight text-[--text-main]">{module.title}</h3>
                  <p className="mt-4 text-sm leading-7 text-[--text-muted]">{module.description}</p>
                </div>
              );
            })}
          </div>
        </section>

        <section className="grid gap-4 lg:grid-cols-4">
          <div className="dossier-panel px-5 py-6 lg:col-span-2">
            <p className="eyebrow">What Makes This Different</p>
            <p className="mt-4 font-display text-4xl leading-none text-[--text-main]">
              学习树、项目地图、证据页面这三层同时存在。
            </p>
            <p className="mt-5 max-w-2xl text-sm leading-7 text-[--text-muted]">
              大多数个人主页只有项目列表，或者只有一堆“我会什么”。这版主页更像一份研究档案：用结构证明你的判断，用项目证明你的选择，用证据证明你的持续投入。
            </p>
          </div>

          <div className="dossier-panel px-5 py-6">
            <p className="eyebrow">Output Form</p>
            <p className="mt-4 text-3xl font-semibold text-[--accent-gold]">Knowledge Base</p>
            <p className="mt-3 text-sm leading-7 text-[--text-muted]">知识库不是附件，而是这个主页背后的内容引擎。</p>
          </div>

          <div className="dossier-panel px-5 py-6">
            <p className="eyebrow">Hiring Value</p>
            <p className="mt-4 text-3xl font-semibold text-[--accent-coral]">Proof Over Claims</p>
            <p className="mt-3 text-sm leading-7 text-[--text-muted]">让招聘方优先看到方法、产出与判断，而不是自我评价。</p>
          </div>
        </section>
      </div>
    </SiteLayout>
  );
}
