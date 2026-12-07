import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import officeCoat from "@/public/lookbook/single-double-coat/single-office.webp";
import weekendCoat from "@/public/lookbook/single-double-coat/single-weekend.webp";
import styles from "../../journal.module.css";

const title = "검정 코트 한 벌로 입는 출근룩과 주말룩 | 오늘핏";
const description = "차콜 스커트와 가죽 부츠, 중청 데님과 워커. 같은 검정 싱글코트를 입은 두 착장에서 옷의 끝선이 어떻게 이어지는지 비교해요.";
const url = "https://onulfit.com/notes/black-coat";
const image = "/lookbook/single-double-coat/single-weekend.webp";
export const metadata: Metadata = {
  title, description, alternates: { canonical: url },
  openGraph: { type: "article", title, description, url, images: [image] },
  twitter: { card: "summary_large_image", title, description, images: [image] },
};

const COAT_LOOKS = [
  {
    image: officeCoat,
    alt: "검정 싱글코트를 열어 입고 검정 니트에 차콜 롱스커트와 검정 가죽 부츠를 매치한 출근룩",
    title: "출근룩 · 차콜 스커트와 가죽 부츠",
    description: "코트 앞을 열면 검정 니트 아래로 차콜 스커트가 보여요. 스커트 밑단이 부츠 목을 덮어 걸을 때도 두 옷 사이가 자연스럽게 이어져요.",
  },
  {
    image: weekendCoat,
    alt: "턱선 길이의 단발 모델이 검정 싱글코트와 회색 니트, 중청 세미 부츠컷 데님에 검정 워커를 신은 주말룩",
    title: "주말룩 · 중청 데님과 검정 워커",
    description: "회색 니트를 중청 데님 안에 넣어 허리선을 살렸어요. 허벅지에 살짝 여유가 있고 무릎 아래로 완만하게 퍼지는 밑단이 워커 발등을 가볍게 덮어요.",
  },
];

export default function CoatNote() {
  return <div className={styles.shell}><div className={styles.wrap}>
    <SiteHeader />
    <main className={styles.note} id="coat-sample">
      <p className={styles.kicker}>Rony’s outfit notes</p>
      <h1 className={styles.noteTitle}>검정 코트 한 벌로,<br />출근룩과 주말룩</h1>
      <p className={styles.lead}>검정 코트 아래로 무엇이 얼마나 보일까요? 두 조합을 나란히 두고 스커트와 부츠가 만나는 선, 데님 밑단이 워커에 닿는 위치를 살펴봤어요.</p>
      <p className={styles.noteMeta}>로니의 착장 노트 · 두 사진은 AI로 연출한 코디 예시예요.</p>
      <div className={styles.spread}>{COAT_LOOKS.map(look =>
        <figure key={look.title}><Image src={look.image} alt={look.alt} sizes="(max-width: 680px) 94vw, 440px" />
          <figcaption><h2>{look.title}</h2><p>{look.description}</p></figcaption>
        </figure>
      )}</div>
      <Link className={styles.textLink} href="/guide/single-double-coat">함께 보기 · 싱글코트와 더블코트의 핏 →</Link>
    </main>
    <SiteFooter />
  </div></div>;
}
