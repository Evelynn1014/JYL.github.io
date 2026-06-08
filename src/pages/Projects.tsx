import SectionHeading from "@/components/SectionHeading";
import SiteLayout from "@/components/SiteLayout";
import { evidenceItems, projectMappings, timeline } from "@/data/siteContent";

export default function Projects() {
  return (
    <SiteLayout>
      <div className="space-y-14 pb-8">
        <section className="dossier-panel px-6 py-6">
          <SectionHeading
            eyebrow="项目与证据"
            title="当前公开展示的内容"
            description="这一页主要放两类内容：正在使用的开源项目，以及已经整理出来的知识库、路线图和页面。"
          />
        </section>

        <section className="dossier-panel px-6 py-6">
          <div className="mb-5">
            <p className="eyebrow">开源项目</p>
            <h2 className="mt-2 text-2xl font-semibold text-[--text-main]">当前重点项目</h2>
          </div>
          <div className="space-y-4">
            {projectMappings.map((project) => (
              <a
                key={project.name}
                href={project.repoUrl}
                target="_blank"
                rel="noreferrer"
                className="block rounded-xl border border-[--border-soft] px-4 py-4 transition hover:bg-[--panel-soft]"
              >
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <h3 className="text-lg font-medium text-[--text-main]">{project.name}</h3>
                  <p className="text-sm text-[--text-faint]">{project.chapter}</p>
                </div>
                <div className="mt-3 flex flex-wrap gap-2">
                  {project.coverage.map((item) => (
                    <span
                      key={item}
                      className="rounded-full border border-[--border-soft] px-3 py-1 text-xs text-[--text-faint]"
                    >
                      {item}
                    </span>
                  ))}
                </div>
                <p className="mt-3 text-sm leading-7 text-[--text-muted]">{project.recommendation}</p>
              </a>
            ))}
          </div>
        </section>

        <section className="grid gap-6 lg:grid-cols-[1fr_1fr]">
          <div className="dossier-panel px-6 py-6">
            <div className="mb-5">
              <p className="eyebrow">公开证据</p>
              <h2 className="mt-2 text-2xl font-semibold text-[--text-main]">可直接查看的输出</h2>
            </div>
            <div className="space-y-4">
              {evidenceItems.map((item) => (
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

          <div className="dossier-panel px-6 py-6">
            <div className="mb-5">
              <p className="eyebrow">时间线</p>
              <h2 className="mt-2 text-2xl font-semibold text-[--text-main]">阶段推进</h2>
            </div>
            <div className="space-y-4">
              {timeline.map((item) => (
                <div key={item.phase} className="rounded-xl border border-[--border-soft] px-4 py-4">
                  <p className="text-sm text-[--text-faint]">{item.phase}</p>
                  <h3 className="mt-2 text-lg font-medium text-[--text-main]">{item.title}</h3>
                  <p className="mt-3 text-sm leading-7 text-[--text-muted]">{item.detail}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </div>
    </SiteLayout>
  );
}
