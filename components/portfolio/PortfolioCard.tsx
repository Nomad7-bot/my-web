import Image from 'next/image'
import Link from 'next/link'
import type { PortfolioItem } from '@/data/portfolio'
import CategoryTag from '@/components/common/CategoryTag'

type PortfolioCardProps = {
  item: PortfolioItem
}

/* 포트폴리오 카드 — 이미지 + 프로젝트명 + 카테고리 태그 */
export default function PortfolioCard({ item }: PortfolioCardProps) {
  return (
    <article className="group">
      <Link href={`/portfolio/${item.slug}`} className="block">
        {/* 커버 이미지 — 3:2 비율 */}
        <div className="relative aspect-[3/2] overflow-hidden rounded-sm bg-[var(--color-bg-secondary)] mb-3">
          <Image
            src={item.coverImage}
            alt={item.title}
            fill
            className="object-cover transition-transform duration-500 group-hover:scale-[1.04]"
            sizes="(max-width: 768px) 50vw, 33vw"
          />
        </div>

        {/* 텍스트 */}
        <div className="space-y-1">
          <CategoryTag category={item.category} />
          <h3 className="text-[0.9rem] font-bold text-[var(--color-text-primary)] leading-snug group-hover:text-[var(--color-accent)] transition-colors duration-200 line-clamp-2">
            {item.title}
          </h3>
          <p className="text-[0.75rem] text-[var(--color-text-tertiary)]">{item.duration}</p>
        </div>
      </Link>
    </article>
  )
}
