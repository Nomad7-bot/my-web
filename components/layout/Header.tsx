import Link from 'next/link'

/* 헤더 — 로고(이탤릭 산세리프) + 네비게이션(홈/포트폴리오/문의) */
export default function Header() {
  const navLinks = [
    { href: '/', label: '홈' },
    { href: '/portfolio', label: '포트폴리오' },
    { href: '/contact', label: '문의' },
  ]

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white/90 backdrop-blur-sm border-b border-[var(--color-border)]">
      <div className="max-w-[1200px] mx-auto px-6 lg:px-12 h-14 flex items-center justify-between">
        {/* 로고 */}
        <Link
          href="/"
          className="text-[1.1rem] font-light italic text-[var(--color-text-primary)] tracking-tight hover:text-[var(--color-accent)] transition-colors duration-200"
          aria-label="THE EDIT 홈으로 이동"
        >
          the edit
        </Link>

        {/* 네비게이션 */}
        <nav aria-label="주요 메뉴">
          <ul className="flex items-center gap-6 sm:gap-8">
            {navLinks.map(({ href, label }) => (
              <li key={href}>
                <Link
                  href={href}
                  className="text-[0.85rem] text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)] transition-colors duration-200"
                >
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  )
}
