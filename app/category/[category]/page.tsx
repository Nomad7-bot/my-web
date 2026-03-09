import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { getArticlesByCategory } from '@/data/articles'
import ArticleFeed from '@/components/home/ArticleFeed'

/* Next.js 15 — params는 반드시 Promise로 받아야 함 */
type Props = {
  params: Promise<{ category: string }>
}

/* 지원하는 카테고리 목록 */
const CATEGORIES: Record<string, string> = {
  tech: 'TECH',
  life: 'LIFE',
  eat: 'EAT',
}

/* 정적 경로 생성 */
export function generateStaticParams() {
  return Object.keys(CATEGORIES).map((category) => ({ category }))
}

/* 카테고리별 메타데이터 생성 */
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { category } = await params
  const label = CATEGORIES[category.toLowerCase()]

  if (!label) return {}

  return {
    title: `${label} 카테고리`,
    description: `${label} 관련 테크 리뷰와 큐레이션 콘텐츠`,
  }
}

/* 카테고리 필터 페이지 */
export default async function CategoryPage({ params }: Props) {
  const { category } = await params
  const normalizedCategory = category.toLowerCase()

  /* 지원하지 않는 카테고리 → 404 */
  if (!CATEGORIES[normalizedCategory]) notFound()

  const articles = getArticlesByCategory(normalizedCategory)
  const label = CATEGORIES[normalizedCategory]

  return (
    <div className="pt-14">
      {/* 카테고리 헤더 */}
      <section className="max-w-[1200px] mx-auto px-6 lg:px-12 pt-16 pb-8 border-b border-[var(--color-border)]">
        <p className="text-[0.65rem] font-semibold tracking-[0.12em] uppercase text-[var(--color-text-tertiary)] mb-2">
          CATEGORY
        </p>
        <h1
          className="font-bold text-[var(--color-text-primary)]"
          style={{
            fontFamily: 'var(--font-noto-serif-kr), serif',
            fontSize: 'clamp(1.5rem, 3vw, 2rem)',
          }}
        >
          {label}
        </h1>
      </section>

      {/* 아티클 피드 */}
      <ArticleFeed articles={articles} />
    </div>
  )
}
