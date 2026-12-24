import { GitBranch, Mail } from "lucide-react";
import { profile } from "@/lib/profile";
import { SectionHeading } from "@/components/section-heading";

const links = [
  {
    label: "이메일",
    value: profile.email,
    href: `mailto:${profile.email}`,
    icon: Mail,
    external: false,
  },
  {
    label: "깃허브",
    value: profile.github,
    href: profile.githubUrl,
    icon: GitBranch,
    external: true,
  },
];

export function ContactSection() {
  return (
    <section
      id="contact"
      aria-labelledby="contact-title"
      className="scroll-mt-16 px-4 py-20 sm:px-8 md:py-28"
    >
      <div className="mx-auto max-w-5xl">
        <SectionHeading
          id="contact-title"
          eyebrow="Contact"
          title="연락하기"
          description="편하게 연락 주세요. 이메일과 깃허브에서 만나 뵙겠습니다."
        />
        <ul className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
          {links.map(({ label, value, href, icon: Icon, external }) => (
            <li key={label} className="min-w-0">
              <a
                href={href}
                {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                className="group flex items-center gap-5 rounded-card border border-border bg-card/70 p-6 backdrop-blur-sm transition-all hover:-translate-y-1 hover:border-primary hover:shadow-[0_0_32px_-12px_var(--primary)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary motion-reduce:transition-none motion-reduce:hover:translate-y-0"
              >
                <span className="flex size-14 shrink-0 items-center justify-center rounded-2xl bg-primary text-primary-foreground">
                  <Icon className="size-6" aria-hidden="true" />
                </span>
                <span className="min-w-0">
                  <span className="block text-sm font-medium text-muted-foreground">
                    {label}
                    {external ? <span className="sr-only"> (새 탭에서 열림)</span> : null}
                  </span>
                  <span className="mt-1 block break-all text-lg font-bold group-hover:text-primary">
                    {value}
                  </span>
                </span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
