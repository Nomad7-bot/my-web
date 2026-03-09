# CLAUDE.md — 테크 IT 매거진 프로젝트

Claude Code가 이 프로젝트에서 작업할 때 반드시 참고하는 파일입니다.

---

## 프로젝트 개요

테크/IT 리뷰 중심 온라인 매거진 웹사이트.  
디자인 레퍼런스: the-edit.co.kr  
디자인 방향: 애플닷컴 스타일 미니멀리즘

---

## 기술 스택

- **Framework**: Next.js 15 (App Router)
- **Styling**: Tailwind CSS v4
- **Language**: TypeScript (strict mode)
- **Font**: Pretendard (본문/UI) + Noto Serif KR (헤드라인)
- **Image**: next/image

---

## 핵심 규칙 (반드시 준수)

### Next.js 15 비동기 params
```tsx
// ✅ 항상 이렇게
export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
}

// ❌ 절대 이렇게 하지 말 것
export default function Page({ params }: { params: { slug: string } }) {
  return <div>{params.slug}</div>
}
```

### fetch 캐싱 (Next.js 15는 기본 캐시 없음)
```tsx
// 정적 데이터
fetch(url, { cache: 'force-cache' })

// 항상 최신 데이터
fetch(url, { cache: 'no-store' })
```

### 컴포넌트 규칙
- Server Component 기본, 인터랙션 필요한 경우만 `'use client'`
- 모든 이미지는 `next/image` 사용, `alt` 필수
- 시맨틱 HTML: `<article>`, `<header>`, `<main>`, `<nav>`, `<section>` 사용

---

## 폴더 구조

```
app/
├── page.tsx                        # 홈
├── articles/[slug]/page.tsx        # 아티클 상세
├── category/[category]/page.tsx    # 카테고리 필터
├── portfolio/
│   ├── page.tsx                    # 포트폴리오 목록
│   └── [slug]/page.tsx             # 포트폴리오 상세
├── contact/
│   ├── page.tsx                    # 문의 폼
│   └── actions.ts                  # Server Action (Resend 이메일 발송)
├── layout.tsx
└── globals.css
components/
├── layout/Header.tsx
├── layout/Footer.tsx
├── home/HeroSection.tsx
├── home/ArticleFeed.tsx
├── common/ArticleCard.tsx
├── portfolio/PortfolioGrid.tsx
├── portfolio/PortfolioCard.tsx
├── portfolio/CtaBanner.tsx
└── contact/ContactForm.tsx
data/
├── articles.ts                     # mock 데이터
└── portfolio.ts                    # 포트폴리오 mock 데이터
```

---

## 디자인 토큰

```css
--color-bg: #ffffff;
--color-bg-secondary: #f5f5f7;
--color-text-primary: #1d1d1f;
--color-text-secondary: #6e6e73;
--color-text-tertiary: #aeaeb2;
--color-accent: #0071e3;
--color-border: #d2d2d7;
```

---

## AI 도구

이 프로젝트는 **Claude Code** 단독으로 작업한다.

### Claude Code 작업 원칙
- 작업 시작 전 항상 이 `CLAUDE.md` 파일을 먼저 읽을 것
- 파일 수정 전 반드시 현재 파일 내용을 확인할 것
- 한 번에 너무 많은 파일을 동시에 수정하지 말 것 (에러 추적 어려움)
- 컴포넌트 생성 → 페이지 연결 → 스타일 순서로 작업

### Claude Code 주요 사용 시나리오
- 프로젝트 초기 세팅 및 폴더 구조 생성
- mock 데이터 일괄 생성 (articles.ts, portfolio.ts)
- 컴포넌트 보일러플레이트 반복 생성
- Server Action + Resend 연동 (contact/actions.ts)
- 빌드 에러 디버깅
- `package.json` 스크립트 관리

---

## 외주 문의 폼 (Server Action + Resend)

```ts
// app/contact/actions.ts
'use server'
import { Resend } from 'resend'

const resend = new Resend(process.env.RESEND_API_KEY)

export async function submitContact(formData: FormData) {
  // 이름, 이메일, 문의유형, 예산, 내용 파싱 후 이메일 발송
}
```

- 환경변수: `RESEND_API_KEY` (.env.local에 추가)
- 설치: `npm install resend`
- 제출 성공 시 인라인 성공 메시지 (페이지 이동 없음)
- 유효성 검사: 필수 필드 미입력 시 인라인 에러 표시

---

## 언어 & 커뮤니케이션 규칙

- 모든 진행 과정, 설명, 답변은 **한국어**로 출력한다
- 코드 주석도 한국어로 작성한다
- 전문 용어는 영어 그대로 쓰되, 처음 등장할 때 괄호로 설명을 붙인다
  - 예: `Server Action (서버에서 실행되는 함수)`

---

## 에러 발생 시 설명 규칙

코드에서 에러가 발생했을 경우, 반드시 아래 형식으로 설명한다.

```
🚨 에러 발생

[ 어떤 에러인가요? ]
에러 이름과 메시지를 한 줄로 요약

[ 왜 발생했나요? ]
초보자도 이해할 수 있도록 에러의 원인을 쉬운 말로 설명
기술적인 용어는 비유나 예시를 들어 풀어서 설명

[ 어떻게 발생했나요? (단계별 과정) ]
1. 어떤 코드가
2. 어떤 상황에서
3. 왜 문제를 일으켰는지
순서대로 설명

[ 해결 방법 ]
수정할 코드와 함께 해결 방법 제시
```

형식: `타입: 한 줄 요약 (한국어)`

| 타입 | 언제 쓰나 |
|------|----------|
| `feat` | 새 기능 추가 |
| `fix` | 버그 수정 |
| `style` | 디자인/CSS 변경 |
| `refactor` | 기능 변화 없는 코드 개선 |
| `chore` | 설정, 패키지 등 기타 |
| `docs` | 문서 수정 |
| `perf` | 성능 개선 |

예시:
- `feat: 문의 폼 추가`
- `fix: 모바일 Hero 레이아웃 깨짐 수정`
- `chore: Resend 패키지 설치`

- `docs/PRD.md` — 제품 요구사항
- `docs/Sitemap.md` — 페이지 구조
- `docs/prompt.md` — 초기 개발 프롬프트
