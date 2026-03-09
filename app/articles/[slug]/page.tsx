import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { getArticleBySlug, articles } from '@/data/articles'
import CategoryTag from '@/components/common/CategoryTag'
import AuthorBadge from '@/components/common/AuthorBadge'

/* Next.js 15 — params는 반드시 Promise로 받아야 함 */
type Props = {
  params: Promise<{ slug: string }>
}

/* 정적 경로 생성 */
export function generateStaticParams() {
  return articles.map((article) => ({ slug: article.slug }))
}

/* 아티클별 메타데이터 생성 */
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const article = getArticleBySlug(slug)

  if (!article) return {}

  return {
    title: article.title,
    description: article.subtitle,
    openGraph: {
      title: article.title,
      description: article.subtitle,
      images: [article.coverImage],
    },
  }
}

/* 아티클 상세 페이지 */
export default async function ArticlePage({ params }: Props) {
  const { slug } = await params
  const article = getArticleBySlug(slug)

  /* 존재하지 않는 slug → 404 */
  if (!article) notFound()

  /* 본문 마크다운 간단 변환 (굵게 처리만 지원) */
  const renderBody = (body: string) => {
    return body.split('\n\n').map((paragraph, index) => {
      if (paragraph.startsWith('**') && paragraph.includes('**\n')) {
        /* **제목** 형식 → h3 */
        const parts = paragraph.split('\n')
        const heading = parts[0].replace(/\*\*/g, '')
        const content = parts.slice(1).join('\n')
        return (
          <div key={index} className="mb-6">
            <h3 className="text-[1rem] font-bold text-[var(--color-text-primary)] mb-2">
              {heading}
            </h3>
            {content && (
              <p className="text-[0.95rem] text-[var(--color-text-secondary)] leading-loose">
                {content}
              </p>
            )}
          </div>
        )
      }

      /* 번호 목록 */
      if (paragraph.match(/^\d+\./m)) {
        const items = paragraph.split('\n').filter(Boolean)
        return (
          <ol key={index} className="mb-6 space-y-2 list-decimal list-inside">
            {items.map((item, i) => (
              <li key={i} className="text-[0.95rem] text-[var(--color-text-secondary)] leading-loose">
                {item.replace(/^\d+\.\s/, '')}
              </li>
            ))}
          </ol>
        )
      }

      /* 일반 단락 */
      return (
        <p key={index} className="mb-6 text-[0.95rem] text-[var(--color-text-secondary)] leading-loose">
          {paragraph}
        </p>
      )
    })
  }

  return (
    <article className="pt-14">
      {/* 커버 이미지 — full-width */}
      <div className="relative w-full h-[50vh] md:h-[60vh] bg-[var(--color-bg-secondary)]">
        <Image
          src={article.coverImage}
          alt={article.title}
          fill
          priority
          className="object-cover"
          sizes="100vw"
        />
      </div>

      {/* 아티클 본문 */}
      <div className="max-w-[720px] mx-auto px-6 py-12">
        {/* 카테고리 태그 */}
        <CategoryTag
          category={article.category}
          href={`/category/${article.category.toLowerCase()}`}
          className="mb-4"
        />

        {/* 제목 */}
        <h1
          className="font-bold leading-tight text-[var(--color-text-primary)] mb-4"
          style={{
            fontFamily: 'var(--font-noto-serif-kr), serif',
            fontSize: 'clamp(1.5rem, 3.5vw, 2.25rem)',
          }}
        >
          {article.title}
        </h1>

        {/* 서브타이틀 */}
        <p className="text-[1rem] text-[var(--color-text-secondary)] leading-relaxed mb-6">
          {article.subtitle}
        </p>

        {/* 구분선 */}
        <div className="border-t border-[var(--color-border)] pt-6 mb-8">
          <AuthorBadge
            name={article.author.name}
            avatar={article.author.avatar}
            date={article.date}
          />
        </div>

        {/* 본문 */}
        <div className="prose-content">
          {renderBody(article.body)}
        </div>

        {/* 뒤로가기 링크 */}
        <div className="mt-16 pt-8 border-t border-[var(--color-border)]">
          <Link
            href="/"
            className="text-[0.85rem] text-[var(--color-text-tertiary)] hover:text-[var(--color-accent)] transition-colors duration-200"
          >
            ← 전체 아티클로 돌아가기
          </Link>
        </div>
      </div>
    </article>
  )
}
