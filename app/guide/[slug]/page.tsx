import Link from "next/link";
import Image from "next/image";
import SiteFooter from "@/components/SiteFooter";
import SiteHeader from "@/components/SiteHeader";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { COVERS, coverFor } from "@/lib/covers";
import { ARTICLES, getArticle, type ArticlePhoto } from "@/lib/articles";
import GuideCTA from "@/components/GuideCTA";

const INK = "#1D1F16";
const ACC = "#5A6122";
const SUB = "#65665A";
const BODY = "#2E2925";
const sans = "var(--font-noto-sans), 'Apple SD Gothic Neo', sans-serif";

const BASE_URL = "https://onulfit.com";

const linkStyle = { color: ACC, fontWeight: 700, textDecoration: "underline", textUnderlineOffset: "3px" };

function inline(text: string) {
  const parts = text.split(/(\[[^\]]+\]\((?:https:\/\/|\/(?!\/))[^)\s]+\))/g);
  return parts.map((part, i) => {
    const m = part.match(/^\[([^\]]+)\]\((https:\/\/[^)\s]+|\/(?!\/)[^)\s]+)\)$/);
    if (!m) return part;
    return m[2].startsWith("https://")
      ? <a key={i} href={m[2]} target="_blank" rel="noopener noreferrer" style={linkStyle}>{m[1]}</a>
      : <Link key={i} href={m[2]} style={linkStyle}>{m[1]}</Link>;
  });
}

function ArticleGallery({ photos }: { photos: ArticlePhoto[] }) {
  return (
    <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 245px), 1fr))", gap: "24px 16px", margin: "18px 0 24px" }}>
      {photos.map((photo) => {
        const picture = <Image src={photo.src} alt={photo.alt} width={photo.width} height={photo.height} unoptimized style={{ display: "block", width: "100%", height: "auto", borderRadius: 2 }} />;
        return (
          <figure key={photo.src} style={{ margin: 0, maxWidth: photo.width }}>
            {photo.href ? (
              <a href={photo.href} target="_blank" rel="noopener noreferrer" style={{ display: "block", ...linkStyle }} aria-label={`${photo.title} 29CM 상품 보기`}>
                {picture}
                <span style={{ display: "block", marginTop: 8 }}>{photo.title} ↗</span>
              </a>
            ) : picture}
            <figcaption style={{ fontFamily: sans, color: SUB, fontSize: 14, lineHeight: 1.6, marginTop: 6, wordBreak: "keep-all" }}>
              {!photo.href && <strong style={{ display: "block", color: INK }}>{photo.title}</strong>}
              {photo.caption}
            </figcaption>
          </figure>
        );
      })}
    </div>
  );
}

interface Props {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return ARTICLES.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const a = getArticle(slug);
  if (!a) return { title: "오늘핏" };
  // 글마다 다른 대표 그림(공유 미리보기·검색 결과용)
  const cover = a.shareImage ?? coverFor(a.slug, a.title);
  const coverImage = { url: cover.url, width: cover.width, height: cover.height, alt: cover.alt };
  return {
    title: a.seoTitle,
    description: a.seoDescription,
    alternates: { canonical: `${BASE_URL}/guide/${a.slug}` },
    openGraph: {
      type: "article",
      publishedTime: a.date,
      modifiedTime: a.updated ?? a.date,
      title: a.seoTitle,
      description: a.seoDescription,
      url: `${BASE_URL}/guide/${a.slug}`,
      siteName: "오늘핏 OnulFit",
      locale: "ko_KR",
      images: [coverImage],
    },
    twitter: { card: "summary_large_image", title: a.seoTitle, description: a.seoDescription, images: [cover.url] },
  };
}

export default async function ArticlePage({ params }: Props) {
  const { slug } = await params;
  const a = getArticle(slug);
  if (!a) notFound();

  // 같은 주제(체형별 코디·퍼스널컬러) 글을 먼저, 모자라면 나머지 글로 채운다
  const others = ARTICLES.filter((x) => x.slug !== a.slug);
  const related = [...others.filter((x) => x.category === a.category), ...others.filter((x) => x.category !== a.category)].slice(0, 3);

  const cover = coverFor(a.slug, a.title);
  const hasCover = !!COVERS[a.slug];
  const shareImage = a.shareImage ?? cover;

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: a.title,
    description: a.seoDescription,
    url: `${BASE_URL}/guide/${a.slug}`,
    inLanguage: "ko",
    datePublished: a.date,
    dateModified: a.updated ?? a.date,
    image: { "@type": "ImageObject", url: `${BASE_URL}${shareImage.url}`, width: shareImage.width, height: shareImage.height },
    mainEntityOfPage: `${BASE_URL}/guide/${a.slug}`,
    author: { "@type": "Organization", name: "오늘핏" },
    publisher: { "@type": "Organization", name: "오늘핏", url: BASE_URL },
  };

  return (
    <main style={{ minHeight: "100dvh", background: "#ECEAE0", padding: "0 20px 72px", display: "flex", flexDirection: "column", alignItems: "center" }}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <article style={{ width: "100%", maxWidth: "640px", paddingTop: "16px" }}>
        <SiteHeader />

        <header style={{ margin: "28px 0 34px" }}>
          <p className="ed-label" style={{ color: ACC, marginBottom: "14px" }}>
            {a.category} · {a.readingTime}분 읽기{a.updated ? ` · ${a.updated.replaceAll("-", ".")} 고침` : ""}
          </p>
          <h1 style={{ fontFamily: sans, fontSize: "clamp(29px, 7.5vw, 42px)", fontWeight: 800, letterSpacing: "-0.055em", color: INK, lineHeight: 1.16, marginBottom: "14px", wordBreak: "keep-all" }}>
            {a.title}
          </h1>
          <p style={{ fontFamily: sans, fontSize: "16px", fontWeight: 500, color: SUB, lineHeight: 1.6, wordBreak: "keep-all", paddingBottom: "18px", borderBottom: `1px solid ${INK}` }}>
            {a.subtitle}
          </p>
        </header>

        {/* 대표 그림 — 글 내용에 맞는 옷 그림(직접 만든 그림). 구글 이미지 검색에도 잡히게 글 화면에 보여 준다 */}
        {hasCover && (
          <figure style={{ margin: "0 0 30px" }}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={cover.webp}
              width={cover.width}
              height={cover.height}
              alt={cover.alt}
              fetchPriority="high"
              style={{ display: "block", width: "100%", height: "auto", border: `1px solid ${INK}`, borderRadius: "2px" }}
            />
          </figure>
        )}

        <div>
          {a.content.split("\n\n").map((p, i) => {
            const gallery = /^\{\{gallery:([a-z-]+)\}\}$/.exec(p);
            if (gallery && a.galleries?.[gallery[1]]) {
              return <ArticleGallery key={i} photos={a.galleries[gallery[1]]} />;
            }
            const heading = /^(##|###) (.+?)(?: \{#([a-z0-9-]+)\})?$/.exec(p);
            if (heading) {
              const [, level, label, id] = heading;
              if (level === "###") {
                return <h3 key={i} id={id} style={{ fontFamily: sans, fontSize: "19px", fontWeight: 700, color: INK, margin: "24px 0 10px", wordBreak: "keep-all" }}>{label}</h3>;
              }
              return (
                <h2 key={i} id={id} style={{ fontFamily: sans, fontSize: "23px", fontWeight: 800, letterSpacing: "-0.045em", color: INK, lineHeight: 1.3, margin: "40px 0 14px", paddingTop: "10px", borderTop: `1px solid ${INK}`, wordBreak: "keep-all" }}>
                  {label}
                </h2>
              );
            }
            return p.startsWith("- ") ? (
              <ul key={i} style={{ margin: "0 0 14px", paddingLeft: "18px" }}>
                {p.split("\n").map((li, j) => (
                  <li key={j} style={{ fontFamily: sans, fontSize: "16px", color: BODY, lineHeight: 1.85, letterSpacing: "-0.015em", wordBreak: "keep-all" }}>
                    {inline(li.replace(/^- /, ""))}
                  </li>
                ))}
              </ul>
            ) : (
              <p key={i} style={{ fontFamily: sans, fontSize: "16px", color: BODY, lineHeight: 1.9, letterSpacing: "-0.015em", margin: "0 0 18px", wordBreak: "keep-all" }}>
                {inline(p)}
              </p>
            );
          })}
        </div>

        {/* CTA — 무료 자가진단(바로 열림) + 1:1 상담 신청 */}
        <GuideCTA slug={a.slug} />

        {/* 관련 글 */}
        <div style={{ borderTop: `1px solid ${INK}`, paddingTop: "10px" }}>
          <p className="ed-label" style={{ color: INK, marginBottom: "4px" }}>
            함께 읽으면 좋은 글
          </p>
          <div style={{ display: "flex", flexDirection: "column" }}>
            {related.map((r) => (
              <Link key={r.slug} href={`/guide/${r.slug}`} style={{ display: "flex", justifyContent: "space-between", gap: "12px", padding: "14px 0", borderBottom: `1px solid ${INK}`, textDecoration: "none", color: INK }}>
                <span>
                  <span style={{ display: "block", fontFamily: sans, fontSize: "16px", fontWeight: 800, letterSpacing: "-0.035em", marginBottom: "2px", wordBreak: "keep-all" }}>{r.title}</span>
                  <span style={{ display: "block", fontFamily: sans, fontSize: "13px", color: SUB, wordBreak: "keep-all" }}>{r.subtitle}</span>
                </span>
                <span aria-hidden style={{ fontSize: "18px" }}>→</span>
              </Link>
            ))}
          </div>
        </div>
        <SiteFooter />
      </article>
    </main>
  );
}
