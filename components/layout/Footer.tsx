import Link from 'next/link'

/* 푸터 — 저작권 + 간단한 링크 */
export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="mt-24 border-t border-[var(--color-border)] bg-[var(--color-bg-secondary)]">
      <div className="max-w-[1200px] mx-auto px-6 lg:px-12 py-10 flex flex-col sm:flex-row items-center justify-between gap-4">
        {/* 로고 + 저작권 */}
        <div className="flex flex-col sm:flex-row items-center gap-2 sm:gap-4">
          <Link
            href="/"
            className="text-[0.9rem] font-light italic text-[var(--color-text-primary)]"
          >
            the edit
          </Link>
          <span className="hidden sm:block text-[var(--color-border)]">|</span>
          <p className="text-[0.75rem] text-[var(--color-text-tertiary)]">
            © {currentYear} THE EDIT. All rights reserved.
          </p>
        </div>

        {/* 링크 */}
        <nav aria-label="푸터 메뉴">
          <ul className="flex items-center gap-5">
            {[
              { href: '/', label: '홈' },
              { href: '/portfolio', label: '포트폴리오' },
              { href: '/contact', label: '문의하기' },
            ].map(({ href, label }) => (
              <li key={href}>
                <Link
                  href={href}
                  className="text-[0.75rem] text-[var(--color-text-tertiary)] hover:text-[var(--color-text-primary)] transition-colors duration-200"
                >
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </footer>
  )
}
