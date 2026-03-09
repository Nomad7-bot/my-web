import Image from 'next/image'
import Link from 'next/link'
import type { Article } from '@/data/articles'
import CategoryTag from './CategoryTag'
import AuthorBadge from './AuthorBadge'

type ArticleCardProps = {
  article: Article
}

/* 아티클 카드 — 썸네일(4:3) + 카테고리 + 제목 + 서브타이틀 + 날짜 + 작성자 */
export default function ArticleCard({ article }: ArticleCardProps) {
  return (
    <article className="group border-b border-[var(--color-border)] pb-8 last:border-none">
      <Link href={`/articles/${article.slug}`} className="flex gap-5 sm:gap-6">
        {/* 썸네일 이미지 — 4:3 비율 */}
        <div className="relative flex-shrink-0 w-28 sm:w-36 md:w-40 aspect-[4/3] overflow-hidden rounded-sm bg-[var(--color-bg-secondary)]">
          <Image
            src={article.coverImage}
            alt={article.title}
            fill
            className="object-cover transition-transform duration-300 group-hover:scale-[1.03]"
            sizes="(max-width: 640px) 112px, (max-width: 768px) 144px, 160px"
          />
        </div>

        {/* 텍스트 영역 */}
        <div className="flex flex-col justify-between flex-1 min-w-0 py-0.5">
          <div className="space-y-1.5">
            {/* 카테고리 태그 */}
            <CategoryTag category={article.category} />

            {/* 아티클 제목 */}
            <h2 className="text-[1rem] sm:text-[1.1rem] font-bold leading-snug text-[var(--color-text-primary)] transition-colors duration-200 group-hover:text-[var(--color-accent)] line-clamp-2">
              {article.title}
            </h2>

            {/* 서브타이틀 */}
            <p className="hidden sm:block text-[0.875rem] text-[var(--color-text-secondary)] leading-relaxed line-clamp-2">
              {article.subtitle}
            </p>
          </div>

          {/* 작성자 + 날짜 */}
          <div className="mt-3">
            <AuthorBadge
              name={article.author.name}
              avatar={article.author.avatar}
              date={article.date}
            />
          </div>
        </div>
      </Link>
    </article>
  )
}
