import type { Metadata } from 'next'
import { portfolioItems } from '@/data/portfolio'
import PortfolioGrid from '@/components/portfolio/PortfolioGrid'
import CtaBanner from '@/components/portfolio/CtaBanner'

export const metadata: Metadata = {
  title: '포트폴리오',
  description: '브랜드 콘텐츠, 제품 리뷰, 영상 제작 등 다양한 작업물을 확인하세요.',
}

/* 포트폴리오 목록 페이지 */
export default function PortfolioPage() {
  return (
    <div className="pt-14">
      {/* 페이지 헤더 */}
      <section className="max-w-[1200px] mx-auto px-6 lg:px-12 pt-16 pb-12 border-b border-[var(--color-border)]">
        <p className="text-[0.65rem] font-semibold tracking-[0.12em] uppercase text-[var(--color-text-tertiary)] mb-3">
          PORTFOLIO
        </p>
        <h1
          className="font-bold text-[var(--color-text-primary)] mb-4"
          style={{
            fontFamily: 'var(--font-noto-serif-kr), serif',
            fontSize: 'clamp(1.75rem, 3vw, 2.5rem)',
          }}
        >
          작업물 소개
        </h1>
        <p className="text-[0.95rem] text-[var(--color-text-secondary)] max-w-lg leading-relaxed">
          브랜드 캠페인부터 제품 리뷰, 영상 제작까지. 함께 만들어온 결과물들을 소개합니다.
        </p>
      </section>

      {/* 포트폴리오 그리드 */}
      <section className="max-w-[1200px] mx-auto px-6 lg:px-12 py-16">
        <PortfolioGrid items={portfolioItems} />
      </section>

      {/* CTA 배너 */}
      <section className="max-w-[1200px] mx-auto px-6 lg:px-12 pb-16">
        <CtaBanner />
      </section>
    </div>
  )
}
