import type { Article } from '@/data/articles'
import ArticleCard from '@/components/common/ArticleCard'

type ArticleFeedProps = {
  articles: Article[]
  title?: string
}

/* 아티클 피드 — 1열(모바일) / 2열(태블릿) / 3열(데스크탑) 반응형 카드 리스트 */
export default function ArticleFeed({ articles, title }: ArticleFeedProps) {
  if (articles.length === 0) {
    return (
      <section className="max-w-[1200px] mx-auto px-6 lg:px-12 py-16">
        <p className="text-[var(--color-text-tertiary)] text-center">아티클이 없습니다.</p>
      </section>
    )
  }

  return (
    <section className="max-w-[1200px] mx-auto px-6 lg:px-12 py-16">
      {/* 섹션 타이틀 (선택) */}
      {title && (
        <h2 className="text-[0.65rem] font-semibold tracking-[0.12em] uppercase text-[var(--color-text-tertiary)] mb-8 pb-4 border-b border-[var(--color-border)]">
          {title}
        </h2>
      )}

      {/* 카드 그리드 — 모바일 1열 / 태블릿 2열 / 데스크탑 3열 */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-0">
        {articles.map((article, index) => (
          <div
            key={article.id}
            className="pt-8 fade-in-card"
            style={{ animationDelay: `${index * 0.08}s` }}
          >
            <ArticleCard article={article} />
          </div>
        ))}
      </div>
    </section>
  )
}
