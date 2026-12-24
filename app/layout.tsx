import type { Metadata, Viewport } from "next";
import { Geist_Mono, Noto_Sans_KR } from "next/font/google";
import "./globals.css";

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

const notoSansKr = Noto_Sans_KR({
  variable: "--font-noto-sans-kr",
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "오미주 | 보안을 생각하는 웹개발자",
  description:
    "서울여자대학교 사이버보안전공 3학년 오미주의 자기소개 페이지. 보안, 개발, UX/UI, 네트워크 관심사와 프로젝트를 소개합니다.",
};

export const viewport: Viewport = {
  themeColor: "#050b1f",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="ko" className={`${notoSansKr.variable} ${geistMono.variable} bg-background`}>
      <body className="min-h-screen font-sans text-foreground antialiased">
        {children}
      </body>
    </html>
  );
}
