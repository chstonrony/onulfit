import Link from "next/link";
import { OPERATOR, CONTACT_EMAIL, INSTAGRAM_URL, INSTAGRAM_HANDLE, BLOG_URL } from "@/lib/consult";

/* ── 모든 화면 공통 하단 (2026-11-08) ──
   개인정보처리방침은 누구나 쉽게 볼 수 있어야 해서 모든 화면 맨 아래에 둔다.
   사업자 등록 후 상호·대표자·사업자번호·연락처를 여기에 더할 것. */

const INK = "var(--t-txt, #1D1F16)";
const SUB = "var(--t-sub, #65665A)";
const sans = "var(--font-noto-sans), 'Apple SD Gothic Neo', sans-serif";

export default function SiteFooter({ style }: { style?: React.CSSProperties }) {
  const link: React.CSSProperties = { color: INK, fontWeight: 700, textDecoration: "none" };
  return (
    <footer
      style={{
        fontFamily: sans, fontSize: "11.5px", lineHeight: 1.7, color: SUB,
        borderTop: `1px solid ${INK}`, marginTop: "48px", padding: "16px 0 8px",
        wordBreak: "keep-all", ...style,
      }}
    >
      <nav style={{ display: "flex", flexWrap: "wrap", gap: "6px 14px", marginBottom: "8px" }}>
        <Link href="/terms" style={link}>이용약관</Link>
        <Link href="/privacy" style={link}>개인정보처리방침</Link>
        <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer" style={link} aria-label={`오늘핏 인스타그램 @${INSTAGRAM_HANDLE}`}>
          인스타그램 @{INSTAGRAM_HANDLE}
        </a>
        <a href={BLOG_URL} target="_blank" rel="noopener noreferrer" style={link} aria-label="오늘핏 네이버 블로그">
          네이버 블로그
        </a>
        {CONTACT_EMAIL && <a href={`mailto:${CONTACT_EMAIL}`} style={link}>운영자 이메일</a>}
      </nav>
      <p style={{ margin: 0 }}>
        오늘핏 · 로니의 개인 패션 노트
      </p>
      <p style={{ margin: "4px 0 0" }}>운영 {OPERATOR}{CONTACT_EMAIL ? ` · ${CONTACT_EMAIL}` : ""}</p>
      <p style={{ margin: "2px 0 0" }}>© {new Date().getFullYear()} 오늘핏 OnulFit</p>
    </footer>
  );
}
