import Image from 'next/image'

type AuthorBadgeProps = {
  name: string
  avatar: string
  date?: string
  /* 밝은 배경 위에 사용할 경우 dark=false (기본), 어두운 배경 위에 사용할 경우 dark=true */
  dark?: boolean
}

/* 작성자 아바타 + 이름 + 날짜 배지 */
export default function AuthorBadge({ name, avatar, date, dark = false }: AuthorBadgeProps) {
  const textColor = dark ? 'text-white/80' : 'text-[var(--color-text-tertiary)]'

  return (
    <div className="flex items-center gap-2">
      {/* 작성자 아바타 */}
      <div className="relative w-6 h-6 rounded-full overflow-hidden flex-shrink-0">
        <Image
          src={avatar}
          alt={`${name} 프로필`}
          fill
          className="object-cover"
          sizes="24px"
        />
      </div>

      {/* 이름 + 날짜 */}
      <div className={`flex items-center gap-1.5 text-[0.75rem] ${textColor}`}>
        <span>{name}</span>
        {date && (
          <>
            <span className="opacity-50">·</span>
            <time>{date}</time>
          </>
        )}
      </div>
    </div>
  )
}
