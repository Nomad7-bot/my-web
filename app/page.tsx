import { getFeaturedArticle, getRecentArticles } from '@/data/articles'
import HeroSection from '@/components/home/HeroSection'
import ArticleFeed from '@/components/home/ArticleFeed'

/* 홈 페이지 — Hero + 아티클 피드 */
export default function HomePage() {
  const featuredArticle = getFeaturedArticle()
  const recentArticles = getRecentArticles()

  return (
    <>
      {/* Hero 섹션 — 피처 아티클 전체 화면 */}
      {featuredArticle && <HeroSection article={featuredArticle} />}

      {/* 아티클 피드 — 헤더 높이(56px)만큼 상단 여백 */}
      <ArticleFeed articles={recentArticles} title="최신 아티클" />
    </>
  )
}
