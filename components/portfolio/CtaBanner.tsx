import Link from 'next/link'

/* CTA 배너 — "함께 작업하고 싶으신가요?" */
export default function CtaBanner() {
  return (
    <section className="bg-[var(--color-bg-secondary)] rounded-sm px-8 py-12 text-center">
      <p className="text-[0.65rem] font-semibold tracking-[0.12em] uppercase text-[var(--color-text-tertiary)] mb-3">
        CONTACT
      </p>
      <h2 className="text-[1.25rem] md:text-[1.5rem] font-bold text-[var(--color-text-primary)] mb-3 leading-snug">
        함께 작업하고 싶으신가요?
      </h2>
      <p className="text-[0.875rem] text-[var(--color-text-secondary)] mb-8 max-w-md mx-auto leading-relaxed">
        브랜드 콘텐츠, 제품 리뷰, 영상 제작 등 다양한 협업을 진행하고 있습니다.
        편하게 문의해 주세요.
      </p>
      <Link
        href="/contact"
        className="inline-block px-8 py-3 bg-[var(--color-text-primary)] text-white text-[0.875rem] font-medium rounded-full hover:bg-[var(--color-accent)] transition-colors duration-200"
      >
        문의하기 →
      </Link>
    </section>
  )
}
