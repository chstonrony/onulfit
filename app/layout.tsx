import type { Metadata, Viewport } from "next";
import { Inter_Tight, Fraunces, Geist, JetBrains_Mono } from "next/font/google";
import Analytics from "@/components/Analytics";
import KakaoInit from "@/components/KakaoInit";
import { OG_IMAGE } from "@/lib/og";
import "./globals.css";

/* 한글 글꼴 Pretendard — 우리 사이트에서 직접 내려 준다 (2026-11-16)
   · 예전: 다른 서버(jsdelivr)의 CSS를 <link>로 불러옴 → 그 서버에 새로 연결하고 CSS를 다 받을 때까지 첫 화면이 기다렸다.
   · 지금: 같은 파일을 public/fonts/pretendard-1.3.9/ 에 두고 우리 서버에서 받는다(이미 열린 연결을 그대로 씀).
     스크립트로 늦게 붙이는 방법은 첫 화면이 조금 더 빠르지만, 다시 방문할 때마다 글꼴이 깜빡여서 쓰지 않았다.
   · 출처·라이선스: public/fonts/pretendard-1.3.9/README.md */
const PRETENDARD_CSS = "/fonts/pretendard-1.3.9/pretendardvariable-dynamic-subset.css";

/* ── 타이포그래피 시스템 (2026-11 리뉴얼) ──────────────────────
   · 그로테스크(영문 워드마크·라벨): Inter Tight — 크고 촘촘한 에디토리얼 헤드라인
   · 액센트 세리프(영문 이탤릭 한마디): Fraunces — 둥글고 통통한 소프트 세리프(2026-11-06, 굵은 한글과 무게 맞춤)
   · 한글(제목·본문 전부): Pretendard — 제목은 굵고 촘촘하게(globals.css)
   기존 인라인 스타일이 쓰는 변수명(--font-cormorant/-jost/-gowun/-noto-sans)은
   그대로 두고, 가리키는 폰트만 바꾼다. ─────────────────────────── */
const grotesk = Inter_Tight({
  variable: "--font-grotesk",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
  display: "swap",
});

const accentSerif = Fraunces({
  variable: "--font-cormorant",
  subsets: ["latin"],
  style: ["normal", "italic"],
  axes: ["SOFT", "opsz"],
  display: "swap",
  preload: false, // 첫 화면에 안 쓰임 — 미리 받지 않음(모바일 첫 화면 속도)
});

/* 오늘의 코디 보드(OutfitBoard) 전용 — 제목 onulfit(Geist), 라벨 테이프 영문(JetBrains Mono) */
const boardTitle = Geist({
  variable: "--font-board-title",
  subsets: ["latin"],
  weight: ["600"],
  display: "swap",
  preload: false,
});
const labelMono = JetBrains_Mono({
  variable: "--font-label-mono",
  subsets: ["latin"],
  weight: ["500", "700"],
  display: "swap",
  preload: false,
});

const PRETENDARD ='"Pretendard Variable", Pretendard, "Apple SD Gothic Neo", "Malgun Gothic", sans-serif';

/* ── 메타데이터 ── */
const homeTitle = "오늘핏 | 로니의 개인 패션 노트 · 데일리룩과 코디 기록";
const homeDescription = "로니가 눈여겨본 옷의 핏과 색, 일상에서 입고 싶은 코디를 기록해요. 계절별 착장 노트와 체형·퍼스널컬러 자가진단을 함께 볼 수 있어요.";

export const metadata: Metadata = {
  title: homeTitle,
  description: homeDescription,
  keywords: ["오늘핏", "로니의 패션 노트", "데일리룩", "체형별 코디", "퍼스널컬러", "패션 레퍼런스"],
  authors: [{ name: "오늘핏 OnulFit" }],
  creator: "오늘핏 OnulFit",
  metadataBase: new URL("https://onulfit.com"),
  /* 대표 주소 표시. 다른 페이지는 각자 자기 주소로 덮어쓴다 */
  alternates: { canonical: "https://onulfit.com" },

  /* ── 검색엔진 소유 확인 (서치콘솔·서치어드바이저 토큰은 Vercel 환경변수로) ── */
  verification: {
    ...(process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION && {
      google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION,
    }),
    ...(process.env.NEXT_PUBLIC_NAVER_SITE_VERIFICATION && {
      other: { "naver-site-verification": process.env.NEXT_PUBLIC_NAVER_SITE_VERIFICATION },
    }),
  },

  /* ── Open Graph (카카오톡·인스타 공유 미리보기) ── */
  openGraph: {
    type: "website",
    url: "https://onulfit.com",
    title: homeTitle,
    description: homeDescription,
    siteName: "오늘핏 OnulFit",
    images: [OG_IMAGE],
    locale: "ko_KR",
  },
  twitter: {
    card: "summary_large_image",
    title: homeTitle,
    description: homeDescription,
    images: [OG_IMAGE.url],
  },

  /* ── PWA + 앱 아이콘 ── */
  manifest: "/manifest.json",
  appleWebApp: {
    capable: true,
    statusBarStyle: "default",
    title: "OnulFit",
  },
  icons: {
    icon: [
      { url: "/favicon.svg", type: "image/svg+xml" },
      { url: "/icon-192.png", sizes: "192x192", type: "image/png" },
    ],
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180" }],
  },
};

/* ── 뷰포트 ── */
export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ECEAE0" },
    { media: "(prefers-color-scheme: dark)", color: "#1D1F16" },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="ko"
      className={`${grotesk.variable} ${accentSerif.variable} ${boardTitle.variable} ${labelMono.variable} h-full`}
      style={{
        /* 라벨·숫자 → 그로테스크(영문) + Pretendard(한글) */
        ["--font-jost" as string]: `var(--font-grotesk), ${PRETENDARD}`,
        /* 한글 제목(구 고운바탕) → Pretendard. 굵기·자간은 globals.css에서 */
        ["--font-gowun" as string]: PRETENDARD,
        ["--font-noto-sans" as string]: PRETENDARD,
      } as React.CSSProperties}
    >
      <head>
        {/* 한글 글꼴 CSS — 같은 서버에서 화면 CSS와 나란히 받는다(새 연결 없음) */}
        <link rel="stylesheet" href={PRETENDARD_CSS} />
        {/* 검색엔진용 구조화 데이터 — 한글 브랜드명 '오늘핏' 인식 */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "WebSite",
              name: "오늘핏",
              alternateName: ["OnulFit", "로니의 패션 노트"],
              url: "https://onulfit.com",
              description: homeDescription,
              inLanguage: "ko",
              sameAs: ["https://www.instagram.com/onulfit.official/", "https://blog.naver.com/chston"],
            }),
          }}
        />
      </head>
      <body className="h-full">
        {children}
      </body>
      <KakaoInit />
      <Analytics gaId="G-01XNX2CRQD" />
    </html>
  );
}
