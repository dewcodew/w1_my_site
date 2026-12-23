import Image from "next/image";
import { ArrowRight, GraduationCap, ShieldCheck } from "lucide-react";
import { profile } from "@/lib/profile";

export function HeroSection() {
  return (
    <section
      id="about"
      aria-labelledby="hero-title"
      className="scroll-mt-16 px-4 pb-20 pt-12 sm:px-8 md:pb-28 md:pt-20"
    >
      <div className="mx-auto flex max-w-5xl flex-col items-center gap-10 md:flex-row md:justify-between md:gap-16">
        <div className="order-2 flex min-w-0 flex-1 flex-col items-center text-center md:order-1 md:items-start md:text-left">
          <p className="mb-5 inline-flex items-center rounded-full bg-accent px-4 py-1.5 text-sm font-medium text-primary">
            안녕하세요, 자기소개 페이지입니다
          </p>
          <h1
            id="hero-title"
            className="text-balance text-4xl font-bold leading-tight tracking-tight sm:text-5xl"
          >
            AI로 배우는
            <br />
            웹개발자 <span className="text-primary">{profile.name}</span>
          </h1>
          <p className="mt-6 max-w-xl text-pretty text-base leading-relaxed text-muted-foreground sm:text-lg">
            AI를 활용해 빠르게 배우고, 직접 만들어 보며 성장하는 대학생입니다.
            작은 서비스라도 끝까지 완성해 보는 경험을 가장 소중히 여깁니다.
          </p>

          <ul className="mt-8 flex flex-col gap-3 text-sm sm:flex-row sm:text-base">
            <li className="flex items-center gap-2 rounded-full border border-border px-4 py-2">
              <GraduationCap className="size-5 text-primary" aria-hidden="true" />
              <span>
                <span className="sr-only">학교: </span>
                {profile.school}
              </span>
            </li>
            <li className="flex items-center gap-2 rounded-full border border-border px-4 py-2">
              <ShieldCheck className="size-5 text-primary" aria-hidden="true" />
              <span>
                <span className="sr-only">전공: </span>
                {profile.major}
              </span>
            </li>
          </ul>

          <div className="mt-10 flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
            <a
              href="#projects"
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-primary px-7 text-base font-bold text-primary-foreground transition-opacity hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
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

        <div className="order-1 shrink-0 md:order-2">
          <div className="rounded-[2rem] border border-border bg-background p-3 shadow-[0_20px_50px_-20px_rgba(217,72,15,0.35)]">
            <Image
              src="/profile.svg"
              alt="단발머리에 주황색 카디건을 입은 여대생 오미주의 프로필 일러스트"
              width={400}
              height={480}
              unoptimized
              priority
              className="h-auto w-44 rounded-3xl sm:w-56 md:w-72"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
