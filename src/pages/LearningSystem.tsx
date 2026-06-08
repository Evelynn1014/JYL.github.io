import PriorityBadge from "@/components/PriorityBadge";
import SectionHeading from "@/components/SectionHeading";
import SiteLayout from "@/components/SiteLayout";
import { gapGroups, learningLeaves, projectMappings } from "@/data/siteContent";

const groupedLeaves = learningLeaves.reduce<Record<string, typeof learningLeaves>>((acc, item) => {
  if (!acc[item.module]) acc[item.module] = [];
  acc[item.module].push(item);
  return acc;
}, {});

export default function LearningSystem() {
  return (
    <SiteLayout>
      <div className="space-y-20 pb-8">
        <section className="space-y-8">
          <SectionHeading
            eyebrow="Learning System"
            title="叶子级学习树不是为了显得全，而是为了让每一项都能被验收。"
            description="这一页对应的是你的大模型专家路线 v2。结构上先看模块，再看叶子子项，再看项目映射和缺口。招聘方不需要读完全部内容，但需要一眼看出你不是在零散学。"
          />
          <div className="grid gap-4 md:grid-cols-3">
            <div className="rounded-[1.75rem] border border-white/10 bg-white/[0.03] p-5">
              <p className="text-xs uppercase tracking-[0.24em] text-slate-400">学习规则</p>
              <p className="mt-3 text-lg font-medium text-white">P0 先打穿</p>
              <p className="mt-3 text-sm leading-7 text-slate-400">先确保面试与项目会直接用到的能力完成闭环，再逐步补齐 P1 和 P2。</p>
            </div>
            <div className="rounded-[1.75rem] border border-white/10 bg-white/[0.03] p-5">
              <p className="text-xs uppercase tracking-[0.24em] text-slate-400">完成定义</p>
              <p className="mt-3 text-lg font-medium text-white">能解释 + 能实践 + 能放进系统</p>
              <p className="mt-3 text-sm leading-7 text-slate-400">每一项至少满足三选二，不接受只记概念名词。</p>
            </div>
            <div className="rounded-[1.75rem] border border-white/10 bg-white/[0.03] p-5">
              <p className="text-xs uppercase tracking-[0.24em] text-slate-400">学习输出</p>
              <p className="mt-3 text-lg font-medium text-white">知识库 + 项目 + 页面</p>
              <p className="mt-3 text-sm leading-7 text-slate-400">让学习不是停留在笔记里，而是能转成公开资产。</p>
            </div>
          </div>
        </section>

        <section className="space-y-8">
          <SectionHeading
            eyebrow="Leaf Nodes"
            title="当前重点叶子子项"
            description="这里只挑出最能说明你当前方法论的叶子项，而不是把整棵树无差别堆出来。"
          />
          <div className="space-y-8">
            {Object.entries(groupedLeaves).map(([module, items]) => (
              <div key={module} className="rounded-[2rem] border border-white/10 bg-slate-950/45 p-6">
                <div className="flex flex-wrap items-end justify-between gap-4">
                  <div>
                    <p className="text-xs uppercase tracking-[0.24em] text-cyan-300/75">Module</p>
                    <h3 className="mt-2 text-2xl font-semibold text-white">{module}</h3>
                  </div>
                  <p className="text-sm text-slate-400">{items.length} 个代表性子项</p>
                </div>
                <div className="mt-6 grid gap-4 md:grid-cols-2">
                  {items.map((item) => (
                    <div key={`${module}-${item.name}`} className="rounded-[1.5rem] border border-white/10 bg-white/[0.03] p-5">
                      <div className="flex items-center justify-between gap-4">
                        <h4 className="text-base font-medium text-white">{item.name}</h4>
                        <PriorityBadge priority={item.priority} />
                      </div>
                      <p className="mt-4 text-sm leading-7 text-slate-400">{item.completion}</p>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="space-y-8">
          <SectionHeading
            eyebrow="Project Mapping"
            title="我用什么项目，分别在补哪一部分能力。"
            description="这部分专门回答一个关键问题：你的项目不是随便收藏的，而是明确挂在学习树章节上的。"
          />
          <div className="grid gap-4 lg:grid-cols-2">
            {projectMappings.map((project) => (
              <a
                key={project.name}
                href={project.repoUrl}
                target="_blank"
                rel="noreferrer"
                className="rounded-[1.75rem] border border-white/10 bg-slate-950/55 p-6 transition hover:-translate-y-1 hover:border-cyan-300/30"
              >
                <p className="text-xs uppercase tracking-[0.24em] text-cyan-300/70">{project.chapter}</p>
                <h3 className="mt-3 text-2xl font-semibold text-white">{project.name}</h3>
                <div className="mt-4 flex flex-wrap gap-2">
                  {project.coverage.map((item) => (
                    <span key={item} className="rounded-full border border-white/10 px-3 py-1 text-xs text-slate-300">
                      {item}
                    </span>
                  ))}
                </div>
                <p className="mt-4 text-sm leading-7 text-slate-400">{project.recommendation}</p>
              </a>
            ))}
          </div>
        </section>

        <section className="space-y-8">
          <SectionHeading
            eyebrow="Current Gaps"
            title="当前真正的缺口，不在于再多学几个名词。"
            description="训练系统、Eval、推理优化和前沿专题仍然是当前短板。这也是后续继续补项目、补实验和补论文阅读的方向。"
          />
          <div className="grid gap-4 lg:grid-cols-2">
            {gapGroups.map((gap) => (
              <div key={gap.title} className="rounded-[1.75rem] border border-white/10 bg-white/[0.03] p-6">
                <h3 className="text-xl font-medium text-white">{gap.title}</h3>
                <ul className="mt-4 space-y-3 text-sm text-slate-400">
                  {gap.items.map((item) => (
                    <li key={item} className="rounded-2xl border border-white/10 px-4 py-3">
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
