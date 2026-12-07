"use client";

import Link from "next/link";
import { track } from "@/lib/track";
import { BlockButton } from "./Editorial";

const INK = "#1D1F16";
const ACC = "#5A6122";
const PAPER = "#ECEAE0";
const FILL = "#BFC266";
const sans = "var(--font-noto-sans), 'Apple SD Gothic Neo', sans-serif";

export default function GuideCTA({ slug }: { slug: string }) {
  return (
    <div style={{ margin: "48px 0 36px", display: "flex", flexDirection: "column", gap: "14px", ["--t-acc" as string]: ACC, ["--t-txt" as string]: INK, ["--t-bg" as string]: PAPER }}>
      {/* 무료 자가진단 */}
      <Link
        href="/self-check?diag=1"
        onClick={() => track("diag_open", { where: "guide", slug })}
        className="fx-btn"
        data-tone="ink"
        style={{
          display: "flex", alignItems: "center", justifyContent: "space-between", minHeight: "62px", padding: "0 18px",
          fontFamily: sans, fontSize: "16px", fontWeight: 700, letterSpacing: "-0.025em",
          color: PAPER, backgroundColor: INK, borderRadius: "2px", textDecoration: "none",
        }}
      >
        내 체형·퍼스널컬러 무료 자가진단 <span style={{ fontSize: "20px" }}>→</span>
      </Link>

      <div style={{ padding: "22px 20px", background: FILL, color: INK, borderRadius: "2px" }}>
        <h2 style={{ fontFamily: sans, fontSize: "23px", lineHeight: 1.3, fontWeight: 800, letterSpacing: "-0.04em" }}>
          검정 코트 한 벌, 두 가지 착장
        </h2>
        <p style={{ fontFamily: sans, fontSize: "15px", lineHeight: 1.7, margin: "10px 0 16px", wordBreak: "keep-all" }}>
          출근할 땐 차콜 스커트와 부츠, 주말엔 중청 데님과 워커. 같은 검정 코트를 입은 두 사진에서 바지 길이와 신발 조합을 비교해 보세요.
        </p>
        <BlockButton href="/notes/black-coat" tone="ink" onClick={() => track("styling_sample_click", { where: "guide", slug })}>
          검정 코트 출근룩·주말룩 보기
        </BlockButton>
      </div>
    </div>
  );
}
