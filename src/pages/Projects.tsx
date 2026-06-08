import { ArrowUpRight, Github, LibraryBig, MapPinned } from "lucide-react";
import SectionHeading from "@/components/SectionHeading";
import SiteLayout from "@/components/SiteLayout";
import { evidenceItems, projectMappings, timeline } from "@/data/siteContent";

export default function Projects() {
  return (
    <SiteLayout>
      <div className="space-y-20 pb-8">
        <section className="space-y-8">
          <SectionHeading
            eyebrow="Projects & Evidence"
            title="项目不是为了凑数量，而是为了证明我在按结构学习。"
            description="这一页把两类东西放在一起：一类是你主动选择的学习项目，一类是你已经产出的可验证证据。前者说明判断力，后者说明执行力。"
          />
          <div className="grid gap-4 md:grid-cols-3">
            <div className="rounded-[1.75rem] border border-white/10 bg-white/[0.03] p-5">
              <Github className="text-cyan-300" size={20} />
              <p className="mt-4 text-lg font-medium text-white">项目不是收藏夹</p>
              <p className="mt-3 text-sm leading-7 text-slate-400">每个项目都对应具体学习章节，而不是随意罗列热门仓库。</p>
            </div>
            <div className="rounded-[1.75rem] border border-white/10 bg-white/[0.03] p-5">
              <LibraryBig className="text-cyan-300" size={20} />
              <p className="mt-4 text-lg font-medium text-white">证据不是口号</p>
              <p className="mt-3 text-sm leading-7 text-slate-400">知识库、站点、路线图和页面，比“我很热爱”更能说明问题。</p>
            </div>
            <div className="rounded-[1.75rem] border border-white/10 bg-white/[0.03] p-5">
              <MapPinned className="text-cyan-300" size={20} />
              <p className="mt-4 text-lg font-medium text-white">持续性比一次性包装更重要</p>
              <p className="mt-3 text-sm leading-7 text-slate-400">阶段推进和复盘记录，能让招聘方看到你是长期投入而不是临时突击。</p>
            </div>
          </div>
        </section>

        <section className="space-y-8">
          <SectionHeading
            eyebrow="Selected Repositories"
            title="当前用于构建大模型能力画像的核心开源项目"
            description="这里只保留真正承担学习职责的项目，不用无关项目稀释叙事。"
          />
          <div className="grid gap-4 lg:grid-cols-2">
            {projectMappings.map((project) => (
              <a
                key={project.name}
                href={project.repoUrl}
                target="_blank"
                rel="noreferrer"
                className="group rounded-[1.75rem] border border-white/10 bg-slate-950/55 p-6 transition hover:-translate-y-1 hover:border-cyan-300/30"
              >
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="text-xs uppercase tracking-[0.24em] text-cyan-300/75">{project.chapter}</p>
                    <h3 className="mt-3 text-2xl font-semibold text-white">{project.name}</h3>
                  </div>
                  <ArrowUpRight className="text-slate-500 transition group-hover:text-cyan-200" size={18} />
                </div>
                <div className="mt-5 flex flex-wrap gap-2">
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
            eyebrow="Evidence"
            title="这些输出是当前最适合对外展示的证据。"
            description="后续你还可以继续补英文版、简历下载和更深的项目介绍页，但现在这些已经足以作为第一版公开资产。"
          />
          <div className="grid gap-4 lg:grid-cols-2">
            {evidenceItems.map((item) => (
              <a
                key={item.title}
                href={item.href}
                target="_blank"
                rel="noreferrer"
                className="rounded-[1.75rem] border border-white/10 bg-white/[0.03] p-6 transition hover:border-cyan-300/30 hover:bg-white/[0.05]"
              >
                <p className="text-xs uppercase tracking-[0.24em] text-cyan-300/75">{item.type}</p>
                <h3 className="mt-3 text-xl font-semibold text-white">{item.title}</h3>
                <p className="mt-4 text-sm leading-7 text-slate-400">{item.description}</p>
              </a>
            ))}
          </div>
        </section>

        <section className="space-y-8">
          <SectionHeading
            eyebrow="Timeline"
            title="当前学习推进的阶段化路径"
            description="它不是简历式的一锤子总结，而是明确展示出你如何一步步把学习计划转成结构化成果。"
          />
          <div className="space-y-4">
            {timeline.map((item) => (
              <div key={item.phase} className="grid gap-4 rounded-[1.75rem] border border-white/10 bg-slate-950/55 p-6 md:grid-cols-[140px_1fr]">
                <p className="text-xs uppercase tracking-[0.24em] text-cyan-300/75">{item.phase}</p>
                <div>
                  <h3 className="text-xl font-medium text-white">{item.title}</h3>
                  <p className="mt-3 text-sm leading-7 text-slate-400">{item.detail}</p>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </SiteLayout>
  );
}
