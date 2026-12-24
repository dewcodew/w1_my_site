import { ArrowRight, GraduationCap, ShieldCheck } from "lucide-react";
import { heroInterests, profile } from "@/lib/profile";

export function HeroSection() {
  return (
    <section
      id="about"
      aria-labelledby="hero-title"
      className="scroll-mt-16 px-4 pb-24 pt-16 sm:px-8 md:pb-32 md:pt-28"
    >
      <div className="mx-auto flex max-w-5xl flex-col items-center text-center md:items-start md:text-left">
        <h1
          id="hero-title"
          className="text-balance text-4xl font-bold leading-tight tracking-tight sm:text-5xl md:text-6xl"
        >
          보안을 생각하는
          <br />
          웹개발자 <span className="text-primary">{profile.name}</span>
        </h1>
        <p className="mt-8 max-w-2xl text-pretty text-base leading-relaxed text-muted-foreground sm:text-lg">
          새로운 해킹 수법과 보안 이슈를 살펴보고, 어떻게 막을 수 있을지 고민합니다.
          개발과 UX/UI를 함께 공부하며 안전하고 쓰기 편한 서비스를 만들어 갑니다.
        </p>

        <ul className="mt-10 flex flex-col gap-3 text-sm sm:flex-row sm:text-base">
          <li className="flex items-center justify-center gap-2 rounded-full border border-border bg-card/70 px-4 py-2 backdrop-blur-sm">
            <GraduationCap className="size-5 text-primary" aria-hidden="true" />
            <span>
              <span className="sr-only">학교: </span>
              {profile.school}
            </span>
          </li>
          <li className="flex items-center justify-center gap-2 rounded-full border border-border bg-card/70 px-4 py-2 backdrop-blur-sm">
            <ShieldCheck className="size-5 text-primary" aria-hidden="true" />
            <span>
              <span className="sr-only">전공: </span>
              {profile.major}
            </span>
          </li>
        </ul>

        <ul
          aria-label="관심사"
          className="mt-3 flex flex-wrap justify-center gap-3 text-sm sm:text-base md:justify-start"
        >
          {heroInterests.map(({ label, icon: Icon }) => (
            <li
              key={label}
              className="flex items-center gap-2 rounded-full border border-border bg-card/70 px-4 py-2 backdrop-blur-sm"
            >
              <Icon className="size-5 text-primary" aria-hidden="true" />
              <span>{label}</span>
            </li>
          ))}
        </ul>

        <div className="mt-12 flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
          <a
            href="#projects"
            className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-primary px-7 text-base font-bold text-primary-foreground shadow-[0_0_28px_-6px_var(--primary)] transition-opacity hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
          >
            프로젝트 보기
            <ArrowRight className="size-5" aria-hidden="true" />
          </a>
          <a
            href="#contact"
            className="inline-flex min-h-12 items-center justify-center rounded-full border border-primary px-7 text-base font-bold text-primary transition-colors hover:bg-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
          >
            연락하기
          </a>
        </div>
      </div>
    </section>
  );
}
