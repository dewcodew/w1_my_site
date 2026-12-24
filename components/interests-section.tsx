import { interests } from "@/lib/profile";
import { SectionHeading } from "@/components/section-heading";

export function InterestsSection() {
  return (
    <section
      id="interests"
      aria-labelledby="interests-title"
      className="scroll-mt-16 border-y border-border/60 bg-card/40 px-4 py-20 sm:px-8 md:py-28"
    >
      <div className="mx-auto max-w-5xl">
        <SectionHeading
          id="interests-title"
          eyebrow="Interests"
          title="관심사"
          description="배우고 만드는 일의 중심에 있는 세 가지 주제입니다."
        />
        <ul className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
          {interests.map(({ title, description, icon: Icon }) => (
            <li
              key={title}
              className="flex min-w-0 flex-col rounded-card border border-border bg-card/70 p-7 backdrop-blur-sm"
            >
              <span className="flex size-12 items-center justify-center rounded-2xl bg-accent text-primary">
                <Icon className="size-6" aria-hidden="true" />
              </span>
              <h3 className="mt-6 text-xl font-bold">{title}</h3>
              <p className="mt-3 text-pretty leading-relaxed text-muted-foreground">
                {description}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
