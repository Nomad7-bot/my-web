/* 아티클 타입 정의 */
export type Article = {
  id: string
  slug: string
  category: 'TECH' | 'LIFE' | 'EAT' | "EDITOR'S PICK"
  title: string
  subtitle: string
  coverImage: string
  date: string
  author: {
    name: string
    avatar: string
  }
  body: string
  isFeatured?: boolean
}

/* Mock 아티클 데이터 */
export const articles: Article[] = [
  {
    id: '1',
    slug: 'galaxy-s26-ultra-review',
    category: "EDITOR'S PICK",
    title: '갤럭시 S26 울트라, 진짜 달라진 게 있을까?',
    subtitle: '1년을 기다린 결과물. S25와 무엇이 다른지 두 달간 써봤다.',
    coverImage: 'https://images.unsplash.com/photo-1610945415295-d9bbf067e59c?w=1200&q=80',
    date: '2026. 02. 18',
    author: {
      name: '김지우',
      avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&q=80',
    },
    body: `삼성 갤럭시 S26 울트라를 두 달 넘게 사용해봤다. 결론부터 말하면 "충분히 좋다". 하지만 S25 울트라 사용자라면 굳이 바꿀 이유는 없다.

**카메라 — 진짜 업그레이드**

2억 화소 메인 센서는 이제 빛 번짐이 확실히 줄었다. 야간에 삼성 특유의 'AI 과처리' 느낌이 눈에 띄게 줄어들었고, 더 자연스럽고 필름 같은 결과물이 나온다. 특히 10배 광학 줌은 여전히 스마트폰 최강이다.

**배터리 — 큰 변화 없음**

5,000mAh에서 5,200mAh로 소폭 증가했지만 체감은 비슷하다. 하루 이상 버티는 건 여전히 헤비 유저 기준으로 도전이다.

**S펜 — 여전히 그 자리에**

S펜은 여전히 갤럭시 울트라만의 차별점이다. 메모, 스케치, PDF 필기까지 대체 불가한 경험을 준다.

**총평**: 신규 구매자라면 강력 추천. 기존 울트라 사용자는 내년을 기다리자.`,
    isFeatured: true,
  },
  {
    id: '2',
    slug: 'macbook-pro-m4-review',
    category: 'TECH',
    title: 'M4 맥북 프로, 크리에이터가 실제로 써본 후기',
    subtitle: '영상 편집부터 3D 렌더링까지. 숫자가 아닌 경험으로 말한다.',
    coverImage: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=1200&q=80',
    date: '2026. 01. 30',
    author: {
      name: '박서연',
      avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&q=80',
    },
    body: `M4 맥북 프로를 6주간 실제 업무에 투입했다. 영상 편집, 디자인, 가끔 3D 작업까지 실제 워크플로우로 테스트한 결과를 공유한다.

**성능 — 숨막히는 속도**

4K ProRes 영상 멀티레이어 타임라인에서 팬이 돌지 않는다. M3 대비 20~30% 빠른 렌더링 속도는 체감이 확실하다. Neural Engine 업그레이드로 AI 기능(배경 제거, 업스케일링)도 거의 실시간이다.

**디스플레이 — 변함없는 최강**

Liquid Retina XDR은 여전히 최고다. 1000nit 지속 밝기, P3 색영역. 외부 모니터가 없어도 전혀 불편함이 없다.

**배터리 — 18시간의 진실**

사무실 환경(영상 스트리밍 없이 개발+디자인)에서 16~17시간 실사용이 가능했다. 충전기 없이 하루 종일 작업 가능한 최초의 노트북이다.`,
    isFeatured: false,
  },
  {
    id: '3',
    slug: 'ai-airconditioner-guide-2026',
    category: 'LIFE',
    title: '2026년 AI 에어컨 추천 — 실제로 전기세가 줄었나?',
    subtitle: '삼성 비스포크 AI vs LG 휘센 AI, 여름 내내 써본 솔직한 비교.',
    coverImage: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=1200&q=80',
    date: '2026. 01. 15',
    author: {
      name: '이도현',
      avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&q=80',
    },
    body: `'AI 에어컨'이라는 말이 단순한 마케팅인지 실제로 차이가 있는지, 여름 내내 직접 검증했다.

**전기세 절감 — 실측 결과**

삼성 비스포크 AI를 사용한 달, 전월 대비 전기세가 약 8% 감소했다. AI가 패턴을 학습해 사전 냉방하는 방식 덕분에 효율이 올랐다.

**LG 휘센 vs 삼성 비스포크**

LG 휘센은 공기질 모니터링과 연동이 더 직관적이다. 삼성은 SmartThings 생태계와의 연동이 압도적이다. 이미 삼성 기기를 쓴다면 삼성, 독립적으로 쓴다면 LG.

**결론**: AI 기능은 진짜로 전기세를 줄여준다. 단, 3~4평 이하 공간에서는 차이가 미미하다.`,
    isFeatured: false,
  },
  {
    id: '4',
    slug: 'best-productivity-apps-2026',
    category: 'TECH',
    title: '2026년 생산성 앱 Best 5 — 에디터가 매일 쓰는 것들',
    subtitle: '수백 개를 써봤다. 살아남은 다섯 개를 소개한다.',
    coverImage: 'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=1200&q=80',
    date: '2025. 12. 28',
    author: {
      name: '김지우',
      avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&q=80',
    },
    body: `수백 개의 앱을 시도했고, 결국 5개만 남았다. 실제로 매일 열고 닫는 앱들이다.

1. **Notion** — 여전히 최강의 두 번째 뇌. AI 기능 추가 후 더욱 강력해졌다.
2. **Raycast** — Mac 런처의 끝판왕. 단축키 하나로 모든 걸 한다.
3. **Readwise Reader** — 읽기 미룬 콘텐츠 관리의 해답.
4. **Superwhisper** — 음성→텍스트 변환. 이제 메모를 말로 한다.
5. **Linear** — 프로젝트 관리. Jira보다 10배 빠르다.`,
    isFeatured: false,
  },
  {
    id: '5',
    slug: 'sony-wh-1000xm6-review',
    category: 'TECH',
    title: 'Sony WH-1000XM6 리뷰 — 노이즈 캔슬링의 새 기준',
    subtitle: '6세대, 드디어 완성됐다. 3년 만의 업그레이드가 가져온 변화.',
    coverImage: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=1200&q=80',
    date: '2025. 12. 10',
    author: {
      name: '박서연',
      avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&q=80',
    },
    body: `XM5 이후 3년 만에 나온 XM6. 소니가 뭘 바꿨고 왜 지금 사야 하는지 설명한다.

**노이즈 캔슬링 — 한 단계 위**

XM5와 비교해 저음역 노이즈 처리가 확실히 강해졌다. 지하철 소음이 거의 들리지 않는다. 에어팟 맥스와 비교해도 대등하거나 일부 환경에서는 더 좋다.

**음질 — 따뜻함을 유지**

소니 특유의 따뜻하고 풍부한 저음은 유지하면서 중고음역 선명도가 올랐다. LDAC으로 연결 시 유선급 음질을 경험할 수 있다.

**총평**: 기존 XM5 사용자라면 업그레이드 권장. 처음 구매라면 현재 최선의 선택이다.`,
    isFeatured: false,
  },
  {
    id: '6',
    slug: 'ipad-pro-m4-creative-workflow',
    category: 'LIFE',
    title: 'iPad Pro M4로 노트북을 대체할 수 있을까?',
    subtitle: '한 달간 노트북을 집에 두고 아이패드만 들고 다닌 결과.',
    coverImage: 'https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=1200&q=80',
    date: '2025. 11. 20',
    author: {
      name: '이도현',
      avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&q=80',
    },
    body: `한 달 동안 맥북 프로를 집에 두고 아이패드 프로 M4만 들고 다녔다. 가능한 일과 불가능한 일을 명확히 정리했다.

**가능했던 것들**
- 이메일, 슬랙, 노션 작업 — 완벽히 대체
- 영상 시청, 웹 브라우징 — 더 나은 경험
- Procreate 드로잉 — 맥북으로는 불가능한 경험
- Final Cut Pro iPad — 간단한 편집은 충분

**불가능했던 것들**
- 복잡한 개발 환경 (터미널 의존 작업)
- After Effects 수준의 영상 편집
- 다중 모니터 확장 작업

**결론**: 콘텐츠 소비 + 간단한 창작 중심이라면 완전 대체 가능. 개발자나 헤비 크리에이터는 보조 기기로.`,
    isFeatured: false,
  },
  {
    id: '7',
    slug: 'home-espresso-machine-guide',
    category: 'EAT',
    title: '홈카페 에스프레소 머신 입문 가이드 — 20만원대 최강자는?',
    subtitle: '카페 창업이 아니라 매일 한 잔을 위해 골랐다.',
    coverImage: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=1200&q=80',
    date: '2025. 11. 05',
    author: {
      name: '김지우',
      avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&q=80',
    },
    body: `20만원대 에스프레소 머신 4종을 직접 사서 한 달씩 써봤다. 진짜 일상에서 쓸 수 있는 게 무엇인지 정리했다.

**De'Longhi Dedica EC685**
가장 추천하는 입문기. 15bar 펌프, 스팀 봉 포함. 라떼를 만들 수 있다는 게 결정적이다.

**Breville Bambino**
호주 브랜드의 정밀함. 3초 예열, 자동 스팀. 단점은 가격이 30만원대 진입.

**결론**: 처음이라면 De'Longhi Dedica로 시작하라. 익숙해지면 그라인더가 더 중요해진다.`,
    isFeatured: false,
  },
]

/* slug로 단일 아티클 조회 */
export function getArticleBySlug(slug: string): Article | undefined {
  return articles.find((article) => article.slug === slug)
}

/* 카테고리로 아티클 필터링 (소문자 카테고리명 입력) */
export function getArticlesByCategory(category: string): Article[] {
  const categoryMap: Record<string, Article['category']> = {
    tech: 'TECH',
    life: 'LIFE',
    eat: 'EAT',
    pick: "EDITOR'S PICK",
  }
  const mapped = categoryMap[category.toLowerCase()]
  if (!mapped) return []
  return articles.filter((article) => article.category === mapped)
}

/* 피처 아티클 조회 */
export function getFeaturedArticle(): Article | undefined {
  return articles.find((article) => article.isFeatured)
}

/* 피처 아티클을 제외한 최신 아티클 목록 */
export function getRecentArticles(): Article[] {
  return articles.filter((article) => !article.isFeatured)
}
