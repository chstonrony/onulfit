import Link from "next/link";

export default function FreeLimitCard() {
  return <div className="rounded border p-4"><p>오늘의 AI 코디 횟수를 모두 사용했어요. 내일 다시 이용할 수 있어요.</p>
    <Link href="/guide" className="underline">스타일 가이드 읽기 →</Link></div>;
}
