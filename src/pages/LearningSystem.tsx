import PriorityBadge from "@/components/PriorityBadge";
import SectionHeading from "@/components/SectionHeading";
import SiteLayout from "@/components/SiteLayout";
import { gapGroups, learningLeaves, projectMappings } from "@/data/siteContent";

const groupedLeaves = learningLeaves.reduce<Record<string, typeof learningLeaves>>((acc, item) => {
  if (!acc[item.module]) acc[item.module] = [];
  acc[item.module].push(item);
  return acc;
}, {});

const learningRules = [
  {
    label: "Rule 01",
    title: "P0 先打穿",
    detail: "先完成会被面试和项目直接调用的知识块，再补 P1 和 P2，避免陷入“越学越散”。",
  },
  {
    label: "Rule 02",
    title: "每项都要能验收",
    detail: "完成标准不是读完一篇文章，而是能解释、能实践、能放进系统叙事。",
  },
  {
    label: "Rule 03",
    title: "项目必须挂章节",
    detail: "每个开源仓库都要回答一个问题：它究竟补的是哪一部分能力。",
  },
];

export default function LearningSystem() {
  return (
    <SiteLayout>
      <div className="space-y-20 pb-8">
        <section className="grid gap-6 xl:grid-cols-[0.95fr_1.05fr]">
          <div className="dossier-panel px-7 py-8">
            <SectionHeading
              eyebrow="Learning System"
              title="叶子级学习树不是为了显得全，而是为了让每一项都能被验收。"
              description="这一页对应的是你的大模型专家路线 v2。它不是大图索引，而是可执行的学习目录：模块、叶子项、项目映射、当前缺口，全都围绕“能否变成公开证据”组织。"
            />
          </div>

          <div className="grid gap-4">
            {learningRules.map((rule, index) => (
              <div
                key={rule.label}
                className={`dossier-panel px-5 py-5 ${index === 1 ? "xl:translate-x-8" : ""}`}
              >
                <div className="flex items-center justify-between gap-4">
                  <p className="eyebrow">{rule.label}</p>
                  <span className="text-sm text-[--accent-coral]">{`0${index + 1}`}</span>
                </div>
                <h3 className="mt-4 font-display text-3xl leading-none text-[--text-main]">{rule.title}</h3>
                <p className="mt-4 text-sm leading-7 text-[--text-muted]">{rule.detail}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="space-y-8">
          <SectionHeading
            eyebrow="Leaf Nodes"
            title="当前重点叶子子项"
            description="这里只挑出足以说明你学习方法论的代表性叶子节点。布局上按模块展开，避免又退回到无差别堆卡片。"
          />

          <div className="space-y-6">
            {Object.entries(groupedLeaves).map(([module, items], moduleIndex) => (
              <div key={module} className="dossier-panel px-6 py-7">
                <div className="grid gap-6 xl:grid-cols-[260px_1fr]">
                  <div className="border border-[--border-soft] bg-[--panel-soft] px-5 py-5">
                    <p className="eyebrow">{`Module 0${moduleIndex + 1}`}</p>
                    <h3 className="mt-4 font-display text-4xl leading-none text-[--text-main]">{module}</h3>
                    <p className="mt-5 text-sm leading-7 text-[--text-muted]">
                      {items.length} 个代表性叶子项，当前版本优先展示能构成求职叙事骨架的部分。
                    </p>
                  </div>

                  <div className="grid gap-4 md:grid-cols-2">
                    {items.map((item) => (
                      <div key={`${module}-${item.name}`} className="border border-[--border-soft] px-5 py-5">
                        <div className="flex items-start justify-between gap-4">
                          <h4 className="text-lg font-medium text-[--text-main]">{item.name}</h4>
                          <PriorityBadge priority={item.priority} />
                        </div>
                        <p className="mt-4 text-sm leading-7 text-[--text-muted]">{item.completion}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="space-y-8">
          <SectionHeading
            eyebrow="Project Mapping"
            title="我用什么项目，分别在补哪一部分能力。"
            description="这部分回答一个招聘方真正关心的问题：这些项目不是你随手收藏的，而是明确挂在学习树章节上的。"
          />

          <div className="space-y-4">
            {projectMappings.map((project, index) => (
              <a
                key={project.name}
                href={project.repoUrl}
                target="_blank"
                rel="noreferrer"
                className="group dossier-panel block px-6 py-6 transition hover:border-[--accent-gold]"
              >
                <div className="grid gap-5 xl:grid-cols-[160px_240px_1fr] xl:items-start">
                  <div>
                    <p className="text-[10px] uppercase tracking-[0.28em] text-[--text-faint]">{`Project 0${index + 1}`}</p>
                    <p className="mt-4 font-display text-3xl leading-none text-[--text-main]">{project.name}</p>
                  </div>

                  <div>
                    <p className="eyebrow">Mapped Chapter</p>
                    <p className="mt-3 text-sm leading-7 text-[--text-muted]">{project.chapter}</p>
                  </div>

                  <div>
                    <div className="flex flex-wrap gap-2">
                      {project.coverage.map((item) => (
                        <span
                          key={item}
                          className="border border-[--border-soft] bg-[--panel-soft] px-3 py-1 text-[11px] uppercase tracking-[0.18em] text-[--accent-ice]"
                        >
                          {item}
                        </span>
                      ))}
                    </div>
                    <p className="mt-4 text-sm leading-7 text-[--text-muted]">{project.recommendation}</p>
                  </div>
                </div>
              </a>
            ))}
          </div>
        </section>

        <section className="space-y-8">
          <SectionHeading
            eyebrow="Current Gaps"
            title="当前真正的缺口，不在于再多学几个名词。"
            description="训练系统、Eval、推理优化和前沿专题仍然是你学习图谱里的主要短板，所以这里用更像风险清单的方式展示。"
          />

          <div className="grid gap-4 lg:grid-cols-2">
            {gapGroups.map((gap, index) => (
              <div key={gap.title} className="dossier-panel px-6 py-6">
                <div className="flex items-center justify-between gap-4">
                  <p className="eyebrow">{`Gap 0${index + 1}`}</p>
                  <span className="text-sm text-[--accent-coral]">Open</span>
                </div>
                <h3 className="mt-4 font-display text-3xl leading-none text-[--text-main]">{gap.title}</h3>
                <ul className="mt-5 space-y-3 text-sm text-[--text-muted]">
                  {gap.items.map((item) => (
                    <li key={item} className="border border-[--border-soft] px-4 py-3">
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>
      </div>
    </SiteLayout>
  );
}
