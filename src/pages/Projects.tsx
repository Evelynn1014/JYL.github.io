import { ArrowUpRight, Github, LibraryBig, MapPinned } from "lucide-react";
import SectionHeading from "@/components/SectionHeading";
import SiteLayout from "@/components/SiteLayout";
import { evidenceItems, projectMappings, timeline } from "@/data/siteContent";

const evidencePrinciples = [
  {
    icon: Github,
    title: "项目不是收藏夹",
    detail: "仓库应该服务于学习主线，而不是把 trending 列表搬过来。",
  },
  {
    icon: LibraryBig,
    title: "证据不是口号",
    detail: "知识库、路线图、页面和项目，比“我很热爱”更能说明问题。",
  },
  {
    icon: MapPinned,
    title: "持续性更重要",
    detail: "阶段推进和复盘比一次性包装更能打动招聘方。",
  },
];

export default function Projects() {
  return (
    <SiteLayout>
      <div className="space-y-20 pb-8">
        <section className="grid gap-6 xl:grid-cols-[1.05fr_0.95fr]">
          <div className="dossier-panel px-7 py-8">
            <SectionHeading
              eyebrow="Projects & Evidence"
              title="项目不是为了凑数量，而是为了证明我在按结构学习。"
              description="这一页把两类东西放在一起：一类是你主动选择的学习项目，一类是你已经产出的公开证据。前者说明判断力，后者说明执行力。"
            />
          </div>

          <div className="grid gap-4">
            {evidencePrinciples.map((item, index) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className={`dossier-panel px-5 py-5 ${index === 1 ? "xl:translate-x-8" : ""}`}
                >
                  <div className="flex items-center justify-between gap-4">
                    <Icon className="text-[--accent-gold]" size={18} />
                    <span className="text-sm text-[--text-faint]">{`0${index + 1}`}</span>
                  </div>
                  <h3 className="mt-4 font-display text-3xl leading-none text-[--text-main]">{item.title}</h3>
                  <p className="mt-4 text-sm leading-7 text-[--text-muted]">{item.detail}</p>
                </div>
              );
            })}
          </div>
        </section>

        <section className="space-y-8">
          <SectionHeading
            eyebrow="Selected Repositories"
            title="当前用于构建大模型能力画像的核心开源项目"
            description="这里只保留真正承担学习职责的项目，不用无关仓库稀释你的主叙事。"
          />

          <div className="space-y-4">
            {projectMappings.map((project, index) => (
              <a
                key={project.name}
                href={project.repoUrl}
                target="_blank"
                rel="noreferrer"
                className="group dossier-panel block px-6 py-6 transition hover:border-[--accent-coral]"
              >
                <div className="grid gap-5 xl:grid-cols-[120px_220px_1fr_40px] xl:items-start">
                  <div>
                    <p className="text-[10px] uppercase tracking-[0.28em] text-[--text-faint]">{`Repo 0${index + 1}`}</p>
                  </div>
                  <div>
                    <p className="font-display text-3xl leading-none text-[--text-main]">{project.name}</p>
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
                  <div className="flex justify-end text-[--accent-gold] transition group-hover:translate-x-1">
                    <ArrowUpRight size={18} />
                  </div>
                </div>
              </a>
            ))}
          </div>
        </section>

        <section className="space-y-8">
          <SectionHeading
            eyebrow="Evidence"
            title="这些输出是当前最适合对外展示的证据。"
            description="这部分不是“更多链接”，而是当前招聘场景下最该被看见的证据集合。"
          />

          <div className="grid gap-4 lg:grid-cols-2">
            {evidenceItems.map((item, index) => (
              <a
                key={item.title}
                href={item.href}
                target="_blank"
                rel="noreferrer"
                className={`dossier-panel block px-6 py-6 transition hover:border-[--accent-gold] ${
                  index === 1 ? "lg:translate-y-10" : ""
                }`}
              >
                <p className="eyebrow">{item.type}</p>
                <h3 className="mt-4 font-display text-4xl leading-none text-[--text-main]">{item.title}</h3>
                <p className="mt-5 text-sm leading-7 text-[--text-muted]">{item.description}</p>
              </a>
            ))}
          </div>
        </section>

        <section className="space-y-8">
          <SectionHeading
            eyebrow="Timeline"
            title="当前学习推进的阶段化路径"
            description="它不是一锤子买卖式的总结，而是明确展示你如何一步步把学习计划变成结构化输出。"
          />

          <div className="space-y-4">
            {timeline.map((item, index) => (
              <div key={item.phase} className="dossier-panel px-6 py-6">
                <div className="grid gap-5 md:grid-cols-[120px_1fr]">
                  <div>
                    <p className="text-[10px] uppercase tracking-[0.28em] text-[--accent-gold]">{item.phase}</p>
                    <p className="mt-4 font-display text-5xl leading-none text-[--text-faint]">{`0${index + 1}`}</p>
                  </div>
                  <div>
                    <h3 className="font-display text-4xl leading-none text-[--text-main]">{item.title}</h3>
                    <p className="mt-5 max-w-3xl text-sm leading-7 text-[--text-muted]">{item.detail}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </SiteLayout>
  );
}
