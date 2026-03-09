'use client'

import { useActionState } from 'react'
import { submitContact, type ContactFormState } from '@/app/contact/actions'

/* 문의 폼 컴포넌트 — Server Action 연동, 인라인 에러/성공 메시지 */
export default function ContactForm() {
  const [state, formAction, isPending] = useActionState<ContactFormState, FormData>(
    submitContact,
    null,
  )

  /* 제출 성공 시 성공 메시지 표시 */
  if (state?.success) {
    return (
      <div className="text-center py-12">
        <div className="w-12 h-12 rounded-full bg-green-50 flex items-center justify-center mx-auto mb-4">
          <svg className="w-6 h-6 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
          </svg>
        </div>
        <h3 className="text-[1.1rem] font-bold text-[var(--color-text-primary)] mb-2">
          문의가 접수됐습니다
        </h3>
        <p className="text-[0.875rem] text-[var(--color-text-secondary)]">{state.message}</p>
      </div>
    )
  }

  return (
    <form action={formAction} className="space-y-6" noValidate>
      {/* 전체 에러 메시지 */}
      {state && !state.success && (
        <div className="px-4 py-3 bg-red-50 border border-red-200 rounded-sm">
          <p className="text-[0.85rem] text-red-600">{state.message}</p>
        </div>
      )}

      {/* 이름 */}
      <div className="space-y-1.5">
        <label htmlFor="name" className="block text-[0.8rem] font-medium text-[var(--color-text-primary)]">
          이름 <span className="text-red-500">*</span>
        </label>
        <input
          id="name"
          name="name"
          type="text"
          required
          placeholder="홍길동"
          className="w-full px-4 py-3 text-[0.875rem] border border-[var(--color-border)] rounded-sm bg-white text-[var(--color-text-primary)] placeholder-[var(--color-text-tertiary)] focus:outline-none focus:border-[var(--color-accent)] transition-colors duration-200"
        />
      </div>

      {/* 이메일 */}
      <div className="space-y-1.5">
        <label htmlFor="email" className="block text-[0.8rem] font-medium text-[var(--color-text-primary)]">
          이메일 <span className="text-red-500">*</span>
        </label>
        <input
          id="email"
          name="email"
          type="email"
          required
          placeholder="hello@example.com"
          className="w-full px-4 py-3 text-[0.875rem] border border-[var(--color-border)] rounded-sm bg-white text-[var(--color-text-primary)] placeholder-[var(--color-text-tertiary)] focus:outline-none focus:border-[var(--color-accent)] transition-colors duration-200"
        />
      </div>

      {/* 문의 유형 */}
      <div className="space-y-1.5">
        <label htmlFor="inquiryType" className="block text-[0.8rem] font-medium text-[var(--color-text-primary)]">
          문의 유형 <span className="text-red-500">*</span>
        </label>
        <select
          id="inquiryType"
          name="inquiryType"
          required
          defaultValue=""
          className="w-full px-4 py-3 text-[0.875rem] border border-[var(--color-border)] rounded-sm bg-white text-[var(--color-text-primary)] focus:outline-none focus:border-[var(--color-accent)] transition-colors duration-200 appearance-none"
        >
          <option value="" disabled>선택해 주세요</option>
          <option value="리뷰 협업">리뷰 협업</option>
          <option value="콘텐츠 제작">콘텐츠 제작</option>
          <option value="기타">기타</option>
        </select>
      </div>

      {/* 예산 범위 (선택) */}
      <div className="space-y-1.5">
        <label htmlFor="budget" className="block text-[0.8rem] font-medium text-[var(--color-text-primary)]">
          예산 범위 <span className="text-[var(--color-text-tertiary)] font-normal">(선택)</span>
        </label>
        <select
          id="budget"
          name="budget"
          defaultValue=""
          className="w-full px-4 py-3 text-[0.875rem] border border-[var(--color-border)] rounded-sm bg-white text-[var(--color-text-primary)] focus:outline-none focus:border-[var(--color-accent)] transition-colors duration-200 appearance-none"
        >
          <option value="">선택 안함</option>
          <option value="~50만원">~50만원</option>
          <option value="50~200만원">50~200만원</option>
          <option value="200만원 이상">200만원 이상</option>
          <option value="협의">협의</option>
        </select>
      </div>

      {/* 문의 내용 */}
      <div className="space-y-1.5">
        <label htmlFor="message" className="block text-[0.8rem] font-medium text-[var(--color-text-primary)]">
          문의 내용 <span className="text-red-500">*</span>
        </label>
        <textarea
          id="message"
          name="message"
          required
          rows={6}
          placeholder="협업 방향, 일정, 요구사항 등을 자유롭게 적어주세요."
          className="w-full px-4 py-3 text-[0.875rem] border border-[var(--color-border)] rounded-sm bg-white text-[var(--color-text-primary)] placeholder-[var(--color-text-tertiary)] focus:outline-none focus:border-[var(--color-accent)] transition-colors duration-200 resize-none"
        />
      </div>

      {/* 제출 버튼 */}
      <button
        type="submit"
        disabled={isPending}
        className="w-full py-4 bg-[var(--color-text-primary)] text-white text-[0.875rem] font-medium rounded-sm hover:bg-[var(--color-accent)] disabled:opacity-50 disabled:cursor-not-allowed transition-colors duration-200"
      >
        {isPending ? '전송 중...' : '문의 보내기'}
      </button>
    </form>
  )
}
