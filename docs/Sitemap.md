# Sitemap — 테크 IT 매거진 웹사이트

**문서 버전**: v1.1  
**작성일**: 2026.03.09

---

## 페이지 구조

```
/ (홈)
├── /articles/[slug]         # 아티클 상세 페이지
├── /category/[category]     # 카테고리 필터 페이지
│   ├── /category/tech
│   ├── /category/life
│   └── /category/eat
├── /portfolio               # 포트폴리오 목록 (갤러리 + 아티클 형식)
│   └── /portfolio/[slug]    # 포트폴리오 상세
└── /contact                 # 외주 문의 폼
```

---

## 페이지별 상세

### `/` 홈
- **목적**: 사이트 진입점, 최신/피처 콘텐츠 노출
- **구성**:
  - Header (로고 + 네비게이션: 홈 / 포트폴리오 / 문의)
  - Hero Section (피처 아티클 1개, 전체 화면)
  - Article Feed (최신 아티클 카드 리스트)
  - Footer

### `/articles/[slug]` 아티클 상세
- **목적**: 아티클 본문 읽기
- **구성**:
  - Header
  - 커버 이미지 (full-width)
  - 카테고리 태그 + 제목 + 서브타이틀
  - 작성자 + 날짜
  - 본문 (긴 형식 텍스트, 이미지 포함)
  - Footer
- **URL 예시**: `/articles/galaxy-s26-review`

### `/category/[category]` 카테고리 페이지
- **목적**: 특정 카테고리 아티클만 모아보기
- **구성**:
  - Header
  - 카테고리 타이틀
  - Article Feed (해당 카테고리만 필터)
  - Footer
- **카테고리 목록**: `tech` / `life` / `eat`

### `/portfolio` 포트폴리오 목록
- **목적**: 작업물 쇼케이스, 외주 수주 유도
- **구성**:
  - Header
  - 페이지 타이틀 + 소개 한 줄
  - 이미지 그리드 (2열 모바일 / 3열 데스크탑) — 각 카드: 커버 이미지 + 프로젝트명 + 카테고리 태그
  - 아티클 형식 작업 케이스 피드 (매거진 카드와 동일한 스타일)
  - CTA 버튼 → `/contact` 이동
  - Footer

### `/portfolio/[slug]` 포트폴리오 상세
- **목적**: 개별 작업물 상세 설명
- **구성**:
  - Header
  - 커버 이미지 (full-width)
  - 프로젝트명 + 카테고리 + 작업 기간
  - 본문 (작업 배경 / 과정 / 결과)
  - 이미지 갤러리
  - CTA: "이런 작업이 필요하신가요? → 문의하기" 버튼
  - Footer

### `/contact` 외주 문의
- **목적**: 외주 프로젝트 문의 접수
- **구성**:
  - Header
  - 페이지 타이틀 + 간단한 소개 문구
  - 문의 폼:
    - 이름 (필수)
    - 이메일 (필수)
    - 문의 유형 선택: `리뷰 협업` / `콘텐츠 제작` / `기타`
    - 예산 범위 선택 (선택): `~50만원` / `50~200만원` / `200만원 이상` / `협의`
    - 문의 내용 textarea (필수)
    - 제출 버튼
  - 제출 후 성공 메시지 (인라인, 페이지 이동 없이)
  - Footer

> **폼 전송 방식**: Next.js Server Action + Resend (이메일 발송 서비스)  
> 환경변수 `RESEND_API_KEY` 필요

---

## 컴포넌트 → 페이지 매핑

| 컴포넌트 | 사용 페이지 |
|----------|------------|
| Header | 전체 |
| Footer | 전체 |
| HeroSection | `/` |
| ArticleFeed | `/`, `/category/[category]` |
| ArticleCard | ArticleFeed, `/portfolio` |
| CategoryTag | ArticleCard, 상세 페이지 |
| AuthorBadge | ArticleCard, 아티클 상세 |
| ArticleBody | `/articles/[slug]`, `/portfolio/[slug]` |
| PortfolioGrid | `/portfolio` |
| PortfolioCard | PortfolioGrid 내부 |
| ContactForm | `/contact` |
| CtaBanner | `/portfolio`, `/portfolio/[slug]` |

---

## 라우팅 전략 (Next.js 15 App Router)

```
app/
├── page.tsx                        # 홈
├── articles/
│   └── [slug]/page.tsx             # 아티클 상세
├── category/
│   └── [category]/page.tsx         # 카테고리 필터
├── portfolio/
│   ├── page.tsx                    # 포트폴리오 목록
│   └── [slug]/page.tsx             # 포트폴리오 상세
├── contact/
│   ├── page.tsx                    # 문의 폼
│   └── actions.ts                  # Server Action (폼 제출 처리)
├── layout.tsx
└── globals.css
```

---

## SEO / 메타데이터 계획

| 페이지 | title | description |
|--------|-------|-------------|
| 홈 | `{사이트명} — 테크 리뷰 매거진` | 에디터가 직접 써본 테크 리뷰 |
| 아티클 상세 | `{아티클 제목} — {사이트명}` | 아티클 서브타이틀 |
| 카테고리 | `{카테고리명} — {사이트명}` | 카테고리 설명 |
| 포트폴리오 | `포트폴리오 — {사이트명}` | 작업물 소개 |
| 문의 | `외주 문의 — {사이트명}` | 협업 및 외주 문의 |

---

## MVP 개발 우선순위

| 순서 | 페이지/기능 | 비고 |
|------|------------|------|
| 1 | 홈 (Hero + Feed) | 핵심 진입점 |
| 2 | 아티클 상세 | 콘텐츠 소비 핵심 |
| 3 | 포트폴리오 목록 + 상세 | 외주 수주 핵심 |
| 4 | 문의 폼 + Server Action | Resend 연동 |
| 5 | 카테고리 필터 | UX 보완 |
