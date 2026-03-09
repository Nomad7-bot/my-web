import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { getPortfolioBySlug, portfolioItems } from '@/data/portfolio'
import CategoryTag from '@/components/common/CategoryTag'
import CtaBanner from '@/components/portfolio/CtaBanner'

/* Next.js 15 — params는 반드시 Promise로 받아야 함 */
type Props = {
  params: Promise<{ slug: string }>
}

/* 정적 경로 생성 */
export function generateStaticParams() {
  return portfolioItems.map((item) => ({ slug: item.slug }))
}

/* 포트폴리오별 메타데이터 생성 */
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const item = getPortfolioBySlug(slug)

  if (!item) return {}

  return {
    title: item.title,
    description: item.summary,
    openGraph: {
      title: item.title,
      description: item.summary,
      images: [item.coverImage],
    },
  }
}

/* 본문 마크다운 간단 렌더링 */
function renderBody(body: string) {
  return body.split('\n\n').map((paragraph, index) => {
    if (paragraph.startsWith('**') && paragraph.includes('**\n')) {
      const parts = paragraph.split('\n')
      const heading = parts[0].replace(/\*\*/g, '')
      const content = parts.slice(1).join('\n')
      return (
        <div key={index} className="mb-6">
          <h3 className="text-[1rem] font-bold text-[var(--color-text-primary)] mb-2">{heading}</h3>
          {content && (
            <p className="text-[0.95rem] text-[var(--color-text-secondary)] leading-loose">{content}</p>
          )}
        </div>
      )
    }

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

    return (
      <p key={index} className="mb-6 text-[0.95rem] text-[var(--color-text-secondary)] leading-loose">
        {paragraph}
      </p>
    )
  })
}

/* 포트폴리오 상세 페이지 */
export default async function PortfolioDetailPage({ params }: Props) {
  const { slug } = await params
  const item = getPortfolioBySlug(slug)

  if (!item) notFound()

  return (
    <article className="pt-14">
      {/* 커버 이미지 — full-width */}
      <div className="relative w-full h-[50vh] md:h-[65vh] bg-[var(--color-bg-secondary)]">
        <Image
          src={item.coverImage}
          alt={item.title}
          fill
          priority
          className="object-cover"
          sizes="100vw"
        />
      </div>

      {/* 본문 영역 */}
      <div className="max-w-[720px] mx-auto px-6 py-12">
        {/* 카테고리 태그 */}
        <CategoryTag category={item.category} className="mb-4" />

        {/* 프로젝트명 */}
        <h1
          className="font-bold leading-tight text-[var(--color-text-primary)] mb-2"
          style={{
            fontFamily: 'var(--font-noto-serif-kr), serif',
            fontSize: 'clamp(1.5rem, 3vw, 2rem)',
          }}
        >
          {item.title}
        </h1>

        {/* 작업 기간 */}
        <p className="text-[0.8rem] text-[var(--color-text-tertiary)] mb-6">{item.duration}</p>

        {/* 요약 */}
        <p className="text-[1rem] text-[var(--color-text-secondary)] leading-relaxed mb-8 pb-8 border-b border-[var(--color-border)]">
          {item.summary}
        </p>

        {/* 본문 */}
        <div>{renderBody(item.body)}</div>
      </div>

      {/* 이미지 갤러리 — 2열 그리드 */}
      <section
        className="max-w-[1200px] mx-auto px-6 lg:px-12 pb-16"
        aria-label="프로젝트 이미지 갤러리"
      >
        <h2 className="text-[0.65rem] font-semibold tracking-[0.12em] uppercase text-[var(--color-text-tertiary)] mb-6">
          GALLERY
        </h2>
        <div className="grid grid-cols-2 gap-4">
          {item.gallery.map((imageUrl, index) => (
            <div
              key={index}
              className="relative aspect-[4/3] overflow-hidden rounded-sm bg-[var(--color-bg-secondary)]"
            >
              <Image
                src={imageUrl}
                alt={`${item.title} 갤러리 이미지 ${index + 1}`}
                fill
                className="object-cover"
                sizes="(max-width: 1200px) 50vw, 600px"
              />
            </div>
          ))}
        </div>
      </section>

      {/* CTA 배너 */}
      <section className="max-w-[1200px] mx-auto px-6 lg:px-12 pb-16">
        <CtaBanner />
      </section>

      {/* 뒤로가기 */}
      <div className="max-w-[1200px] mx-auto px-6 lg:px-12 pb-16">
        <Link
          href="/portfolio"
          className="text-[0.85rem] text-[var(--color-text-tertiary)] hover:text-[var(--color-accent)] transition-colors duration-200"
        >
          ← 포트폴리오로 돌아가기
        </Link>
      </div>
    </article>
  )
}
