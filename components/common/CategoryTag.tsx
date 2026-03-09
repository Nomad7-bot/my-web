import Link from 'next/link'

type CategoryTagProps = {
  category: string
  /* 링크로 사용할 경우 href 전달 */
  href?: string
  className?: string
}

/* 카테고리 태그 — Pretendard 600, 0.65rem, letter-spacing 넓게 */
export default function CategoryTag({ category, href, className = '' }: CategoryTagProps) {
  const baseStyle = `
    inline-block
    text-[0.65rem]
    font-semibold
    tracking-[0.12em]
    uppercase
    text-[var(--color-text-secondary)]
    transition-colors
    duration-200
    hover:text-[var(--color-accent)]
    ${className}
  `

  if (href) {
    return (
      <Link href={href} className={baseStyle}>
        {category}
      </Link>
    )
  }

  return <span className={baseStyle}>{category}</span>
}
