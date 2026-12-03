import type { Metadata } from "next";

const title = "남양주 다산 1:1 스타일 컨설팅 · 검정 코트 코디 예시 | 오늘핏";
const description = "검정 코트 한 벌을 차콜 스커트 출근룩과 중청 데님 주말룩으로 입은 예시를 보세요. 남양주 다산에서 내 체형과 색에 맞는 코디를 함께 찾고, 상담 비용과 일정은 신청 후 개별로 안내해 드려요.";
const url = "https://onulfit.com/apply";
const sampleImage = { url: "/lookbook/single-double-coat/single-weekend.webp", width: 766, height: 1022, alt: "검정 코트에 중청 데님과 워커를 매치한 오늘핏 주말룩 예시" };

export const metadata: Metadata = {
  title, description, alternates: { canonical: url },
  openGraph: { type: "website", title, description, url, siteName: "오늘핏", locale: "ko_KR", images: [sampleImage] },
  twitter: { card: "summary_large_image", title, description, images: [sampleImage] },
};

export default function ApplyLayout({ children }: { children: React.ReactNode }) {
  return children;
}
