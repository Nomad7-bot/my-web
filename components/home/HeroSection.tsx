import Image from 'next/image'
import Link from 'next/link'
import type { Article } from '@/data/articles'
import CategoryTag from '@/components/common/CategoryTag'
import AuthorBadge from '@/components/common/AuthorBadge'

type HeroSectionProps = {
  article: Article
}

/* Hero 섹션 — 100vh full-bleed 피처 아티클, 그라디언트 오버레이, 좌하단 텍스트 */
export default function HeroSection({ article }: HeroSectionProps) {
  return (
    <section className="relative w-full h-screen min-h-[600px] overflow-hidden">
      {/* 배경 이미지 */}
      <Image
        src={article.coverImage}
        alt={article.title}
        fill
        priority
        className="object-cover"
        sizes="100vw"
      />

      {/* 그라디언트 오버레이 — 하단에서 위로 점점 투명해짐 */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'linear-gradient(to top, rgba(0,0,0,0.85) 0%, rgba(0,0,0,0.4) 40%, rgba(0,0,0,0.1) 70%, transparent 100%)',
        }}
      />

      {/* 텍스트 블록 — 좌하단 */}
      <div className="absolute bottom-0 left-0 right-0 px-6 pb-12 lg:px-12 lg:pb-16">
        <div className="max-w-[1200px] mx-auto">
          <Link href={`/articles/${article.slug}`} className="group block max-w-2xl">
            {/* 카테고리 태그 */}
            <span className="animate-fade-up inline-block text-[0.65rem] font-semibold tracking-[0.14em] uppercase text-white/70 mb-3">
              {article.category}
            </span>

            {/* 메인 타이틀 — Noto Serif KR */}
            <h1
              className="animate-fade-up-delay-1 font-bold leading-tight text-white mb-3 transition-opacity duration-200 group-hover:opacity-80"
              style={{
                fontFamily: 'var(--font-noto-serif-kr), serif',
                fontSize: 'clamp(1.75rem, 4vw, 3rem)',
              }}
            >
              {article.title}
            </h1>

            {/* 서브타이틀 */}
            <p className="animate-fade-up-delay-2 text-[0.9rem] text-white/70 leading-relaxed mb-5 max-w-xl">
              {article.subtitle}
            </p>

            {/* 날짜 + 작성자 */}
            <div className="animate-fade-up-delay-3">
              <AuthorBadge
                name={article.author.name}
                avatar={article.author.avatar}
                date={article.date}
                dark
              />
            </div>
          </Link>
        </div>
      </div>
    </section>
  )
}
