import Image from "next/image";
import Link from "next/link";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import { BLOG_URL, INSTAGRAM_URL } from "@/lib/consult";
import weekend from "@/public/lookbook/single-double-coat/single-weekend.webp";
import styles from "./journal.module.css";

const notes = [
  { href: "/guide/single-double-coat", title: "싱글코트와 더블코트, 어깨선부터 보기", detail: "같은 회색이라도 단추 배열과 옷깃이 바꾸는 인상" },
  { href: "/guide/wave-styling", title: "웨이브 체형의 겨울 옷장", detail: "두꺼운 옷을 겹칠 때 허리선을 살리는 방법" },
  { href: "/guide/personal-color-muffler-bag", title: "얼굴 가까이에 둘 머플러 색", detail: "퍼스널컬러로 살펴보는 머플러와 가방 조합" },
];

export default function Home() {
  return (
    <div className={styles.shell}><div className={styles.wrap}>
      <SiteHeader />
      <main>
        <header className={styles.hero}>
          <div className={styles.intro}>
            <p className={styles.kicker}>Rony’s fashion journal</p>
            <h1>로니의<br />패션 노트<span>.</span></h1>
            <p className={styles.lead}>입고 나간 옷과 눈길이 머문 룩을 모아요. 코트 아래로 보이는 데님의 길이, 얼굴 옆에 두고 싶은 색처럼 다음에 입을 때 기억하고 싶은 것들을 적습니다.</p>
            <a className={styles.textLink} href={INSTAGRAM_URL}>인스타그램에서 일상 룩 보기 ↗</a>
          </div>
          <figure className={styles.cover}>
            <Link href="/notes/black-coat"><Image src={weekend} preload alt="검정 코트 아래 중청 데님이 워커 위로 떨어지는 주말 착장" sizes="(max-width: 680px) 94vw, 520px" /></Link>
            <figcaption><Link href="/notes/black-coat">착장 노트 · 검정 코트의 주말 ↓</Link><small>AI 착장 예시</small></figcaption>
          </figure>
        </header>
        <section className={styles.section}>
          <div className={styles.heading}><h2>다시 보고 싶은 코디</h2><Link href="/guide">전체 가이드 →</Link></div>
          {notes.map(note => <Link key={note.href} className={styles.row} href={note.href}><span><strong>{note.title}</strong><small>{note.detail}</small></span><span aria-hidden="true">↗</span></Link>)}
        </section>
        <section className={styles.bottom}>
          <div><h2>내 체형과 색 알아보기</h2><p>골격과 퍼스널컬러를 10문항으로 살펴보고, 내 옷에 어울리는 핏과 색 조합을 찾아보세요.</p><Link className={styles.textLink} href="/self-check">자가진단 열기 →</Link></div>
          <div><h2>로니의 기록장</h2><p>짧은 착장 메모는 인스타그램에, 한 가지 핏을 더 길게 살펴본 이야기는 블로그에 모아요.</p><a className={styles.textLink} href={BLOG_URL}>네이버 블로그 읽기 ↗</a></div>
        </section>
      </main>
      <SiteFooter />
    </div></div>
  );
}
