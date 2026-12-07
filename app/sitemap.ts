import type { MetadataRoute } from "next";
import { ARTICLES } from "@/lib/articles";
import { COVERS, coverFor } from "@/lib/covers";

const BASE_URL = "https://onulfit.com";

export default function sitemap(): MetadataRoute.Sitemap {
  const servicePagesUpdated = "2026-12-07T00:00:00Z";
  // 글은 실제로 쓰거나 고친 날을 알려야 검색엔진이 수정일을 믿고 다시 읽어간다
  const articleDate = (a: (typeof ARTICLES)[number]) => new Date(a.updated ?? a.date);
  const latest = new Date(Math.max(...ARTICLES.map((a) => articleDate(a).getTime())));
  return [
    { url: BASE_URL, lastModified: servicePagesUpdated, changeFrequency: "weekly", priority: 1 },
    { url: `${BASE_URL}/notes/black-coat`, lastModified: servicePagesUpdated, changeFrequency: "monthly", priority: 0.8 },
    { url: `${BASE_URL}/self-check`, changeFrequency: "monthly", priority: 0.9 },
    { url: `${BASE_URL}/guide`, lastModified: latest, changeFrequency: "weekly", priority: 0.8 },
    ...ARTICLES.map((a) => ({
      url: `${BASE_URL}/guide/${a.slug}`,
      lastModified: articleDate(a),
      changeFrequency: "monthly" as const,
      priority: 0.7,
      // 글의 대표 그림도 함께 알린다(구글 이미지 검색)
      ...(a.shareImage ? { images: [`${BASE_URL}${a.shareImage.url}`] } :
        COVERS[a.slug] ? { images: [`${BASE_URL}${coverFor(a.slug, a.title).url.split("?")[0]}`] } : {}),
    })),
  ];
}
