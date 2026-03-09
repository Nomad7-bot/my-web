import type { Metadata } from 'next'
import ContactForm from '@/components/contact/ContactForm'

export const metadata: Metadata = {
  title: '외주 문의',
  description: '브랜드 콘텐츠, 제품 리뷰, 영상 제작 등 협업 및 외주 문의를 남겨주세요.',
}

/* 외주 문의 페이지 */
export default function ContactPage() {
  return (
    <div className="pt-14">
      <div className="max-w-[1200px] mx-auto px-6 lg:px-12">
        {/* 2열 레이아웃 — 좌: 소개, 우: 폼 */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 py-16 lg:py-20">
          {/* 좌측 — 소개 */}
          <section>
            <p className="text-[0.65rem] font-semibold tracking-[0.12em] uppercase text-[var(--color-text-tertiary)] mb-4">
              CONTACT
            </p>
            <h1
              className="font-bold text-[var(--color-text-primary)] mb-6 leading-tight"
              style={{
                fontFamily: 'var(--font-noto-serif-kr), serif',
                fontSize: 'clamp(1.75rem, 3vw, 2.25rem)',
              }}
            >
              함께 만들어봐요
            </h1>
            <p className="text-[0.95rem] text-[var(--color-text-secondary)] leading-loose mb-8 max-w-sm">
              브랜드 캠페인 콘텐츠, 제품 리뷰, 영상 제작 등 다양한 협업을 진행하고 있습니다.
              어떤 형태든 편하게 문의해 주세요.
            </p>

            {/* 협업 유형 안내 */}
            <div className="space-y-4 border-t border-[var(--color-border)] pt-8">
              {[
                {
                  type: '리뷰 협업',
                  desc: '제품 제공 후 에디토리얼 리뷰 아티클 및 소셜 콘텐츠 제작',
                },
                {
                  type: '콘텐츠 제작',
                  desc: '브랜드 스토리텔링 콘텐츠, 영상 제작, SNS 캠페인 운영',
                },
                {
                  type: '기타 협업',
                  desc: '강연, 멘토링, 이벤트 등 다양한 형태의 협업',
                },
              ].map(({ type, desc }) => (
                <div key={type}>
                  <p className="text-[0.8rem] font-bold text-[var(--color-text-primary)] mb-0.5">{type}</p>
                  <p className="text-[0.8rem] text-[var(--color-text-secondary)]">{desc}</p>
                </div>
              ))}
            </div>
          </section>

          {/* 우측 — 문의 폼 */}
          <section aria-label="문의 폼">
            <ContactForm />
          </section>
        </div>
      </div>
    </div>
  )
}
