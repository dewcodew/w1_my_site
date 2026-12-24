import {
  BarChart3,
  Code2,
  Network,
  PenTool,
  Sparkles,
  Terminal,
  type LucideIcon,
} from "lucide-react";

export const profile = {
  name: "오미주",
  title: "보안을 생각하는 웹개발자 오미주",
  school: "서울여자대학교",
  major: "사이버보안전공 3학년",
  email: "duuduu@co.kr",
  github: "github.com/dewcodew",
  githubUrl: "https://github.com/dewcodew",
} as const;

export const navItems = [
  { id: "about", label: "소개" },
  { id: "interests", label: "관심사" },
  { id: "projects", label: "프로젝트" },
  { id: "contact", label: "연락" },
] as const;

export const heroInterests: { label: string; icon: LucideIcon }[] = [
  { label: "AI 활용", icon: Sparkles },
  { label: "웹개발", icon: Code2 },
  { label: "데이터분석", icon: BarChart3 },
  { label: "개발", icon: Terminal },
  { label: "UX/UI", icon: PenTool },
  { label: "네트워크", icon: Network },
];

export type Interest = {
  title: string;
  description: string;
  icon: LucideIcon;
};

export const interests: Interest[] = [
  {
    title: "AI 활용",
    description:
      "생성형 AI를 학습 파트너로 삼아 개념을 빠르게 이해하고, 반복 작업을 자동화하는 방법을 탐구합니다.",
    icon: Sparkles,
  },
  {
    title: "웹개발",
    description:
      "Next.js와 TypeScript로 사용자가 바로 써 볼 수 있는 서비스를 만들며 화면부터 배포까지 경험합니다.",
    icon: Code2,
  },
  {
    title: "데이터분석",
    description:
      "데이터를 정리하고 시각화해 숨은 패턴을 찾고, 근거 있는 의사결정에 필요한 인사이트를 도출합니다.",
    icon: BarChart3,
  },
];

export type Project = {
  id: string;
  name: string;
  tag: string;
  summary: [string, string];
  period: string;
  role: string;
  stack: string[];
  background: string;
  work: string[];
  result: string;
};

export const projects: Project[] = [
  {
    id: "project-studymate",
    name: "StudyMate: AI 학습 도우미",
    tag: "AI 활용 · 웹개발",
    summary: [
      "강의 노트를 붙여 넣으면 핵심 요약과 퀴즈를 만들어 줍니다.",
      "Next.js와 AI SDK로 만든 개인 학습 웹 서비스입니다.",
    ],
    period: "2026.03 – 2026.06 (개인 프로젝트)",
    role: "기획, 디자인, 프론트엔드·백엔드 개발",
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "AI SDK"],
    background:
      "시험 기간마다 긴 강의 노트를 다시 정리하느라 시간이 많이 들었습니다. 요약과 복습 문제를 한 번에 만들어 주는 도구가 있다면 학습 효율이 높아질 것이라 생각해 시작했습니다.",
    work: [
      "노트 텍스트를 입력하면 핵심 개념 요약과 객관식 퀴즈 5문항을 생성하는 기능 구현",
      "AI 응답을 서버에서만 호출하고 입력 길이와 형식을 검증해 보안과 비용을 관리",
      "모바일에서도 편하게 복습할 수 있도록 카드형 퀴즈 화면과 오답 다시 보기 구성",
    ],
    result:
      "같은 과목 수강생 10명이 사용해 보았고, 복습 준비 시간이 체감상 절반 가까이 줄었다는 피드백을 받았습니다.",
  },
  {
    id: "project-cafe-insight",
    name: "캠퍼스 카페 혼잡도 분석 대시보드",
    tag: "데이터분석 · 웹개발",
    summary: [
      "교내 카페의 시간대별 방문 데이터를 분석해 시각화했습니다.",
      "한가한 시간대를 한눈에 확인할 수 있는 대시보드입니다.",
    ],
    period: "2025.09 – 2025.12 (팀 프로젝트, 3인)",
    role: "데이터 전처리, 시각화, 대시보드 화면 개발",
    stack: ["Python", "Pandas", "Next.js", "Recharts"],
    background:
      "점심시간마다 카페 대기 줄이 길어 시간을 낭비한다는 불편에서 출발했습니다. 가상의 방문 기록 데이터를 만들어 혼잡 패턴을 분석하고, 학생들이 방문 시간을 고를 수 있도록 돕고자 했습니다.",
    work: [
      "결측치와 이상치를 정리하고 요일·시간대별 방문 수를 집계하는 전처리 파이프라인 작성",
      "혼잡도를 여유·보통·혼잡 3단계로 나누는 기준을 세우고 히트맵과 막대 차트로 시각화",
      "분석 결과를 웹 대시보드로 구현해 요일과 시간을 선택하면 예상 혼잡도를 확인하도록 구성",
    ],
    result:
      "분석 결과 평일 12시~13시에 방문이 가장 몰리는 것을 확인했고, 11시 30분 이전 방문을 추천하는 안내를 대시보드에 반영했습니다.",
  },
];
