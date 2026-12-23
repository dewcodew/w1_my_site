import { profile } from "@/lib/profile";

export function SiteFooter() {
  return (
    <footer className="border-t border-border px-4 py-10 sm:px-8">
      <div className="mx-auto flex max-w-5xl flex-col items-center justify-between gap-3 text-center text-sm text-muted-foreground md:flex-row md:text-left">
        <p>© 2026 {profile.name}. All rights reserved.</p>
        <p>이 페이지의 모든 인적 사항과 프로젝트는 가상의 정보입니다.</p>
      </div>
    </footer>
  );
}
