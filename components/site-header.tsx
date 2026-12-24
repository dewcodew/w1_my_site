"use client";

import { useEffect, useState } from "react";
import { navItems, profile } from "@/lib/profile";
import { ThemeToggle } from "@/components/theme-toggle";

export function SiteHeader() {
  const [activeId, setActiveId] = useState<string>(navItems[0].id);

  useEffect(() => {
    const sections = navItems
      .map((item) => document.getElementById(item.id))
      .filter((el): el is HTMLElement => el !== null);

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible) setActiveId(visible.target.id);
      },
      { rootMargin: "-30% 0px -55% 0px", threshold: [0, 0.25, 0.5, 1] },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/90 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-5xl items-center justify-between gap-2 px-4 sm:px-8">
        <a
          href="#about"
          className="shrink-0 text-base font-bold tracking-tight text-foreground sm:text-lg"
        >
          {profile.name}
          <span className="text-primary">.</span>
        </a>
        <nav aria-label="주요 메뉴">
          <ul className="flex items-center gap-0.5 sm:gap-2">
            {navItems.map((item) => {
              const isActive = activeId === item.id;
              return (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    aria-current={isActive ? "true" : undefined}
                    className={`inline-flex min-h-11 items-center rounded-full px-2.5 text-sm font-medium transition-colors sm:px-4 ${
                      isActive
                        ? "bg-accent text-primary"
                        : "text-muted-foreground hover:bg-accent hover:text-primary"
                    }`}
                  >
                    {item.label}
                  </a>
                </li>
              );
            })}
            <li className="ml-1 sm:ml-2">
              <ThemeToggle />
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
}
