import { ArrowRight, ArrowUp } from "lucide-react";
import { projects } from "@/lib/profile";
import { SectionHeading } from "@/components/section-heading";

export function ProjectsSection() {
  return (
    <>
      <section
        id="projects"
        aria-labelledby="projects-title"
        className="scroll-mt-16 px-4 py-20 sm:px-8 md:py-28"
      >
        <div className="mx-auto max-w-5xl">
          <SectionHeading
            id="projects-title"
            eyebrow="Projects"
            title="프로젝트"
            description="카드를 누르면 아래 상세 설명으로 이동합니다."
          />
          <ul className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
            {projects.map((project) => (
              <li key={project.id} className="min-w-0">
                <a
                  href={`#${project.id}`}
                  className="group flex h-full flex-col rounded-card border border-border bg-card/70 p-7 backdrop-blur-sm transition-all hover:-translate-y-1 hover:border-primary hover:shadow-[0_0_32px_-12px_var(--primary)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary motion-reduce:transition-none motion-reduce:hover:translate-y-0"
                >
                  <span className="w-fit rounded-full bg-accent px-3 py-1 text-sm font-medium text-primary">
                    {project.tag}
                  </span>
                  <h3 className="mt-5 text-balance text-xl font-bold leading-snug">
                    {project.name}
                  </h3>
                  <div className="mt-3 flex flex-col gap-1 leading-relaxed text-muted-foreground">
                    <p>{project.summary[0]}</p>
                    <p>{project.summary[1]}</p>
                  </div>
                  <span className="mt-6 inline-flex items-center gap-2 pt-1 font-bold text-primary">
                    상세 설명 보기
                    <ArrowRight
                      className="size-5 transition-transform group-hover:translate-x-1 motion-reduce:transition-none"
                      aria-hidden="true"
                    />
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section
        id="project-details"
        aria-labelledby="project-details-title"
        className="border-y border-border/60 bg-card/40 px-4 py-20 sm:px-8 md:py-28"
      >
        <div className="mx-auto max-w-5xl">
          <SectionHeading
            id="project-details-title"
            eyebrow="Project Details"
            title="프로젝트 상세 설명"
          />
          <div className="mt-12 flex flex-col gap-8">
            {projects.map((project) => (
              <article
                key={project.id}
                id={project.id}
                aria-labelledby={`${project.id}-title`}
                className="scroll-mt-24 min-w-0 rounded-card border border-border bg-card/80 p-6 backdrop-blur-sm sm:p-10"
              >
                <span className="rounded-full bg-accent px-3 py-1 text-sm font-medium text-primary">
                  {project.tag}
                </span>
                <h3
                  id={`${project.id}-title`}
                  className="mt-5 text-balance text-2xl font-bold leading-snug sm:text-3xl"
                >
                  {project.name}
                </h3>

                <dl className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2">
                  <div className="min-w-0">
                    <dt className="text-sm font-bold text-primary">진행 기간</dt>
                    <dd className="mt-1 leading-relaxed">{project.period}</dd>
                  </div>
                  <div className="min-w-0">
                    <dt className="text-sm font-bold text-primary">담당 역할</dt>
                    <dd className="mt-1 leading-relaxed">{project.role}</dd>
                  </div>
                </dl>

                <div className="mt-8">
                  <h4 className="text-sm font-bold text-primary">사용 기술</h4>
                  <ul className="mt-3 flex flex-wrap gap-2">
                    {project.stack.map((tech) => (
                      <li
                        key={tech}
                        className="rounded-full border border-border px-3 py-1 text-sm"
                      >
                        {tech}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-8">
                  <h4 className="text-sm font-bold text-primary">프로젝트 배경</h4>
                  <p className="mt-2 text-pretty leading-relaxed text-muted-foreground">
                    {project.background}
                  </p>
                </div>

                <div className="mt-8">
                  <h4 className="text-sm font-bold text-primary">주요 작업</h4>
                  <ul className="mt-3 flex flex-col gap-2 leading-relaxed text-muted-foreground">
                    {project.work.map((item) => (
                      <li key={item} className="flex gap-3">
                        <span
                          className="mt-2.5 size-1.5 shrink-0 rounded-full bg-primary"
                          aria-hidden="true"
                        />
                        <span className="min-w-0">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-8 rounded-2xl bg-accent p-5">
                  <h4 className="text-sm font-bold text-primary">결과</h4>
                  <p className="mt-2 text-pretty leading-relaxed">{project.result}</p>
                </div>

                <a
                  href="#projects"
                  className="mt-8 inline-flex min-h-11 items-center gap-2 rounded-full border border-primary px-5 font-bold text-primary transition-colors hover:bg-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                >
                  <ArrowUp className="size-5" aria-hidden="true" />
                  프로젝트 목록으로
                </a>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
