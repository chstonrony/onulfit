import type { Metadata } from "next";
export const metadata: Metadata = {
  title: "내 옷으로 코디해 보기 | 오늘핏", description: "가진 옷과 일정을 적어 AI 코디 아이디어를 살펴보세요.",
  alternates: { canonical: "https://onulfit.com/style-tool" },
};
export default function Layout({children}: {children: React.ReactNode}) { return children; }
