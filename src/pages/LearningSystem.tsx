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
      <div className="space-y-14 pb-8">
        <section className="dossier-panel px-6 py-6">
          <SectionHeading
            eyebrow="学习体系"
            title="当前学习路线"
            description="按模块梳理基础原理、训练与对齐、推理与服务、RAG、Agent 和评测工程。每个子项都尽量配完成标准，避免只停留在概念层。"
          />
        </section>

        <section className="space-y-5">
          {Object.entries(groupedLeaves).map(([module, items]) => (
            <div key={module} className="dossier-panel px-6 py-6">
              <div className="mb-5 flex items-center justify-between gap-4">
                <div>
                  <p className="eyebrow">{module}</p>
                  <h2 className="mt-2 text-2xl font-semibold text-[--text-main]">{module}</h2>
                </div>
                <p className="text-sm text-[--text-faint]">{items.length} 个子项</p>
              </div>

              <div className="grid gap-4 md:grid-cols-2">
                {items.map((item) => (
                  <div key={`${module}-${item.name}`} className="rounded-xl border border-[--border-soft] px-4 py-4">
                    <div className="flex items-start justify-between gap-4">
                      <h3 className="text-lg font-medium text-[--text-main]">{item.name}</h3>
                      <PriorityBadge priority={item.priority} />
                    </div>
                    <p className="mt-3 text-sm leading-7 text-[--text-muted]">{item.completion}</p>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </section>

        <section className="grid gap-6 lg:grid-cols-[1fr_1fr]">
          <div className="dossier-panel px-6 py-6">
            <SectionHeading
              eyebrow="项目映射"
              title="项目对应的学习位置"
              description="这些开源项目分别挂在不同模块下，用来补特定能力。"
            />
            <div className="mt-5 space-y-4">
              {projectMappings.map((project) => (
                <a
                  key={project.name}
                  href={project.repoUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="block rounded-xl border border-[--border-soft] px-4 py-4 transition hover:bg-[--panel-soft]"
                >
                  <h3 className="text-lg font-medium text-[--text-main]">{project.name}</h3>
                  <p className="mt-2 text-sm text-[--text-faint]">{project.chapter}</p>
                  <p className="mt-3 text-sm leading-7 text-[--text-muted]">{project.recommendation}</p>
                </a>
              ))}
            </div>
          </div>

          <div className="dossier-panel px-6 py-6">
            <SectionHeading
              eyebrow="当前缺口"
              title="还需要继续补的部分"
              description="训练系统、Eval、推理优化和前沿专题仍然是当前比较欠缺的部分。"
            />
            <div className="mt-5 space-y-4">
              {gapGroups.map((gap) => (
                <div key={gap.title} className="rounded-xl border border-[--border-soft] px-4 py-4">
                  <h3 className="text-lg font-medium text-[--text-main]">{gap.title}</h3>
                  <ul className="mt-3 space-y-2 text-sm text-[--text-muted]">
                    {gap.items.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>
      </div>
    </SiteLayout>
  );
}
