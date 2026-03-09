import type { PortfolioItem } from '@/data/portfolio'
import PortfolioCard from './PortfolioCard'

type PortfolioGridProps = {
  items: PortfolioItem[]
}

/* 포트폴리오 그리드 — 2열(모바일) / 3열(데스크탑) */
export default function PortfolioGrid({ items }: PortfolioGridProps) {
  return (
    <div className="grid grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
      {items.map((item) => (
        <PortfolioCard key={item.id} item={item} />
      ))}
    </div>
  )
}
