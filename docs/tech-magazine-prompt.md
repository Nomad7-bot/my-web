# 테크 IT 매거진 웹사이트 개발 프롬프트

## 프로젝트 개요

테크/IT 리뷰 중심의 온라인 매거진 웹사이트를 만든다.  
레퍼런스 사이트: the-edit.co.kr  
디자인 방향: 애플닷컴 스타일의 미니멀리즘 — 여백, 타이포그래피, 흑/백/회색 중심

---

## 기술 스택

- **Framework**: Next.js 15 (App Router)
- **Styling**: Tailwind CSS
- **Font**:
  - 본문/UI 전반: `Pretendard` (한글 최적화 산세리프, 가독성 최고) — `@next/font/local` 또는 CDN(`cdn.jsdelivr.net/gh/orioncactus/pretendard`) 사용
  - 헤드라인(Hero 타이틀): `Noto Serif KR` (Google Fonts, `next/font/google`)
  - 영문 보조: Pretendard에 라틴 포함되어 있어 별도 불필요
- **Language**: TypeScript
- **Image**: next/image
- **AI 도구**: Claude Code

> ⚠️ **Next.js 15 주의사항**: `params`와 `searchParams`는 반드시 `async/await`로 처리할 것
> ```tsx
> // ✅ Next.js 15 방식
> export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
>   const { slug } = await params
> }
> ```

---

## 페이지 구조

### 1. 홈페이지 (`/`)

#### Hero Section
- 전체 뷰포트 높이(100vh)를 꽉 채우는 피처 아티클 카드
- 고화질 커버 이미지를 배경으로 full-bleed 레이아웃
- 이미지 위에 subtle 그라디언트 오버레이 (하단 → 투명)
- 좌하단에 텍스트 블록:
  - 카테고리 태그 (대문자, 자간 넓게, 작은 사이즈) — 예: `EDITOR'S PICK`
  - 메인 타이틀 (크고 굵은 세리프체, 2~3줄)
  - 서브타이틀 (작은 산세리프체)
  - 날짜 + 작성자 (하단)
- 우상단에 로고 ("the edit" 스타일, 이탤릭 산세리프) + 햄버거 메뉴

#### Article Feed (Hero 아래)
- 카드 리스트 레이아웃 (모바일: 1열, 태블릿+: 2열, 데스크탑: 3열)
- 각 카드 구성:
  - 좌측: 정사각형에 가까운 썸네일 이미지 (aspect-ratio: 4/3)
  - 우측: 카테고리 태그 → 제목(굵은 산세리프) → 서브타이틀 → 날짜 → 작성자 아바타 + 이름
- 카드 사이 구분선 (얇은 회색 border-bottom)
- 카드 호버 시: 제목에 underline 애니메이션

### 2. 포트폴리오 페이지 (`/portfolio`)

#### 포트폴리오 목록
- 상단: 페이지 타이틀 + 한 줄 소개
- 이미지 그리드 (2열 모바일 / 3열 데스크탑) — 커버 이미지 + 프로젝트명 + 카테고리 태그
- 그리드 아래: 아티클 카드 형식의 케이스 스터디 피드 (홈 피드와 동일한 스타일)
- 하단 CTA 버튼: "함께 작업하고 싶으신가요? → 문의하기" → `/contact`

#### 포트폴리오 상세 (`/portfolio/[slug]`)
- 커버 이미지 full-width
- 프로젝트명 + 카테고리 + 작업 기간
- 본문: 작업 배경 / 과정 / 결과
- 이미지 갤러리 (2열 그리드)
- 하단 CTA 배너: "이런 작업이 필요하신가요?" + 문의하기 버튼

### 3. 외주 문의 페이지 (`/contact`)

- 페이지 타이틀 + 간단한 소개 문구
- 문의 폼 필드:
  - 이름 (필수)
  - 이메일 (필수)
  - 문의 유형: `리뷰 협업` / `콘텐츠 제작` / `기타` (select)
  - 예산 범위: `~50만원` / `50~200만원` / `200만원 이상` / `협의` (select, 선택)
  - 문의 내용 (textarea, 필수)
  - 제출 버튼
- 제출 방식: **Next.js Server Action + Resend** 이메일 발송
- 제출 성공 시 인라인 성공 메시지 (페이지 이동 없음)
- 유효성 검사: 필수 필드 미입력 시 인라인 에러 표시



### 컬러 팔레트 (애플 미니멀)
```css
--color-bg: #ffffff;
--color-bg-secondary: #f5f5f7;  /* 애플 라이트 그레이 */
--color-text-primary: #1d1d1f;  /* 애플 블랙 */
--color-text-secondary: #6e6e73; /* 애플 미디엄 그레이 */
--color-text-tertiary: #aeaeb2; /* 연한 그레이 */
--color-accent: #0071e3;        /* 애플 블루 (링크, 태그 hover) */
--color-border: #d2d2d7;        /* 구분선 */
```

### 타이포그래피
- **사이트 로고**: `Pretendard`, italic, weight 300, 산세리프
- **Hero 타이틀**: `Noto Serif KR`, 700, 2.5rem~4rem, line-height 1.15
- **카테고리 태그**: `Pretendard`, 600, 0.65rem, letter-spacing 0.12em, 대문자
- **아티클 제목**: `Pretendard`, 700, 1.2rem~1.5rem
- **서브타이틀**: `Pretendard`, 400, 0.875rem, color: secondary
- **날짜/작성자**: `Pretendard`, 400, 0.75rem, color: tertiary

> **Pretendard 적용 방법**
> ```css
> /* globals.css */
> @import url('https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/static/pretendard.min.css');
>
> body {
>   font-family: 'Pretendard', -apple-system, BlinkMacSystemFont, sans-serif;
> }
> ```

### 레이아웃
- 최대 너비: `1200px`, 좌우 padding: `1.5rem` (모바일) / `3rem` (데스크탑)
- 카드 간격: `2rem`
- 섹션 간 여백: `4rem`

---

## 컴포넌트 목록

```
components/
├── layout/
│   ├── Header.tsx         # 로고 + 홈/포트폴리오/문의 네비게이션
│   └── Footer.tsx
├── home/
│   ├── HeroSection.tsx
│   └── ArticleFeed.tsx
├── portfolio/
│   ├── PortfolioGrid.tsx  # 이미지 그리드
│   ├── PortfolioCard.tsx  # 그리드 카드
│   └── CtaBanner.tsx      # "함께 작업하고 싶으신가요?" 배너
├── contact/
│   └── ContactForm.tsx    # 문의 폼 (Server Action 연동)
└── common/
    ├── ArticleCard.tsx
    ├── CategoryTag.tsx
    └── AuthorBadge.tsx
```

---

## 샘플 데이터 (`data/articles.ts`)

아래 구조로 mock 데이터 5~8개 생성:

```typescript
type Article = {
  id: string;
  category: 'TECH' | 'LIFE' | 'EAT' | 'EDITOR\'S PICK';
  title: string;
  subtitle: string;
  coverImage: string;  // unsplash URL 사용
  date: string;        // 'YYYY. MM. DD'
  author: {
    name: string;
    avatar: string;    // unsplash URL
  };
  isFeatured?: boolean; // Hero에 표시할 아티클
};
```

카테고리 예시: 갤럭시 S26 리뷰, 맥북 네오 리뷰, AI 에어컨 추천, 앱 추천 등 테크 주제로 작성

`data/portfolio.ts`도 동일한 구조로 3~5개 생성:

```typescript
type PortfolioItem = {
  id: string;
  slug: string;
  title: string;
  category: string;          // 예: '브랜드 콘텐츠' | '제품 리뷰' | '영상 제작'
  coverImage: string;
  duration: string;          // 예: '2025.10 — 2025.11'
  summary: string;
  body: string;              // 마크다운 형식 본문
  gallery: string[];         // 이미지 URL 배열
};
```

---

## 애니메이션 & 인터랙션

- 페이지 로드 시: Hero 텍스트 fade-up (staggered, CSS transition)
- 스크롤 시: 아티클 카드 순차적 fade-in (Intersection Observer)
- 카드 호버: 이미지 scale(1.03), 제목 color 변경 (부드럽게, 200ms)
- 카테고리 태그 호버: accent 컬러로 변경

---

## 추가 지시사항

1. 모바일 퍼스트로 반응형 구현 (breakpoint: sm 640px / md 768px / lg 1024px)
2. `<Image>` 컴포넌트에 `priority` 속성을 Hero 이미지에 추가 (LCP 최적화)
3. 접근성: 모든 이미지에 `alt` 텍스트, 시맨틱 HTML (`<article>`, `<header>`, `<main>`, `<nav>`)
4. 한글 폰트 최적화: `display: 'swap'`, 필요한 subset만 로드
5. 다크모드는 이번 버전에서 제외

---

## 시작 명령어

```bash
npx create-next-app@latest tech-magazine --typescript --tailwind --app
cd tech-magazine
npm install resend
# Pretendard는 CDN 방식 사용 (globals.css에 @import)
# .env.local에 RESEND_API_KEY 추가 필요
```

위 구조대로 프로젝트를 세팅하고, `app/page.tsx`에서 `HeroSection`과 `ArticleFeed`를 불러오는 홈페이지를 완성해줘.
