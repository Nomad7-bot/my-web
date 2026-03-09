/* 포트폴리오 타입 정의 */
export type PortfolioItem = {
  id: string
  slug: string
  title: string
  category: '브랜드 콘텐츠' | '제품 리뷰' | '영상 제작' | '소셜 미디어'
  coverImage: string
  duration: string
  summary: string
  body: string
  gallery: string[]
}

/* Mock 포트폴리오 데이터 */
export const portfolioItems: PortfolioItem[] = [
  {
    id: '1',
    slug: 'samsung-bespoke-campaign',
    title: '삼성 비스포크 AI — 브랜드 캠페인 콘텐츠',
    category: '브랜드 콘텐츠',
    coverImage: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&q=80',
    duration: '2025.09 — 2025.10',
    summary: '삼성전자 비스포크 AI 가전 라인업의 출시 캠페인 콘텐츠를 기획·제작했다.',
    body: `**작업 배경**

삼성전자 비스포크 AI 가전 신제품 라인업 출시에 맞춰, 실제 사용자 관점의 콘텐츠가 필요했다. 기존 브랜드 광고의 딱딱함 대신, 에디토리얼 방식으로 제품의 일상 속 가치를 전달하는 것이 목표였다.

**작업 과정**

1. 제품 사전 체험 및 사용 시나리오 도출
2. 리뷰 아티클 5편 기획 및 집필 (매거진 에디토리얼 형식)
3. 제품 스타일링 및 현장 촬영 (서울 은평구 스튜디오)
4. 소셜 미디어 바이럴 콘텐츠 편집

**결과**

콘텐츠 조회수 280만, 브랜드 검색량 34% 증가, 캠페인 기간 내 제품 문의 2배 상승.`,
    gallery: [
      'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=800&q=80',
      'https://images.unsplash.com/photo-1585771724684-38269d6639fd?w=800&q=80',
      'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=800&q=80',
      'https://images.unsplash.com/photo-1585771724684-38269d6639fd?w=800&q=80',
    ],
  },
  {
    id: '2',
    slug: 'apple-product-review-series',
    title: 'Apple 신제품 리뷰 시리즈 — 6개월 장기 프로젝트',
    category: '제품 리뷰',
    coverImage: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=800&q=80',
    duration: '2025.04 — 2025.09',
    summary: 'Apple 주요 신제품 6종에 대한 장기 심층 리뷰 시리즈를 제작했다.',
    body: `**작업 배경**

구매를 결정하기 전에 "진짜 오래 써본 사람의 솔직한 이야기"가 필요하다는 독자 피드백에서 출발했다. 6개월간 Apple 신제품을 실제 일상에서 사용하며 장기 리뷰를 연재했다.

**작업 과정**

1. 제품별 3~6개월 장기 사용 계획 수립
2. 주요 테스트 시나리오 설계 (배터리, 카메라, 성능, 내구성)
3. 월별 업데이트 아티클 + 최종 종합 리뷰 작성
4. 유튜브 요약 영상 제작 (편당 평균 15만 조회수)

**결과**

시리즈 누적 조회수 890만, 구독자 1.2만 증가, 제휴 링크를 통한 실구매 전환율 8.3%.`,
    gallery: [
      'https://images.unsplash.com/photo-1510557880182-3d4d3cba35a5?w=800&q=80',
      'https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=800&q=80',
      'https://images.unsplash.com/photo-1605464315542-bda3e2f4dae1?w=800&q=80',
      'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=800&q=80',
    ],
  },
  {
    id: '3',
    slug: 'sony-audio-documentary',
    title: 'Sony Audio — 사운드 다큐멘터리 영상',
    category: '영상 제작',
    coverImage: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800&q=80',
    duration: '2025.07 — 2025.08',
    summary: '소니 오디오 제품 라인업을 위한 시네마틱 브랜드 다큐멘터리를 기획·제작했다.',
    body: `**작업 배경**

"소리를 보여달라"는 소니코리아의 요청으로 시작됐다. 제품 스펙이 아닌 음악과 소리가 일상을 어떻게 바꾸는지 이야기하는 미니 다큐멘터리를 제작했다.

**작업 과정**

1. 실제 Sony 제품 사용자 3인 섭외 및 인터뷰 기획
2. 3일간 서울, 강릉 로케이션 촬영
3. 색보정 및 사운드 디자인 (소니 스튜디오 협업)
4. 유튜브 20분 풀버전 + 소셜용 90초 컷 편집

**결과**

풀버전 조회수 45만, 소셜 컷 바이럴 도달 320만, 소니코리아 공식 채널 재게시.`,
    gallery: [
      'https://images.unsplash.com/photo-1598488035139-bdbb2231ce04?w=800&q=80',
      'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&q=80',
      'https://images.unsplash.com/photo-1570654639102-bdd95efeca7a?w=800&q=80',
      'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=800&q=80',
    ],
  },
  {
    id: '4',
    slug: 'lg-gram-social-campaign',
    title: 'LG 그램 — 소셜 미디어 캠페인',
    category: '소셜 미디어',
    coverImage: 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=800&q=80',
    duration: '2025.02 — 2025.03',
    summary: 'LG 그램 신학기 캠페인의 인스타그램·틱톡 콘텐츠 전략을 수립하고 제작했다.',
    body: `**작업 배경**

LG전자 그램 노트북의 신학기 구매 시즌 캠페인. 20대 대학생·직장인을 타겟으로 "가볍다"는 제품 특성을 감성적으로 전달하는 소셜 콘텐츠 전략이 필요했다.

**작업 과정**

1. 20대 실사용자 패널 10명 리서치 및 인사이트 도출
2. 인스타그램 피드 12장 기획 및 스타일링 촬영
3. 틱톡 15초 숏폼 4편 기획·촬영·편집
4. 릴스·틱톡 동시 업로드 및 해시태그 전략 실행

**결과**

인스타그램 팔로워 3,200명 증가, 릴스 평균 도달 18만, 틱톡 캠페인 영상 총 조회수 440만.`,
    gallery: [
      'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=800&q=80',
      'https://images.unsplash.com/photo-1484788984921-03950022c9ef?w=800&q=80',
      'https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=800&q=80',
      'https://images.unsplash.com/photo-1593642632559-0c6d3fc62b89?w=800&q=80',
    ],
  },
]

/* slug로 단일 포트폴리오 조회 */
export function getPortfolioBySlug(slug: string): PortfolioItem | undefined {
  return portfolioItems.find((item) => item.slug === slug)
}
