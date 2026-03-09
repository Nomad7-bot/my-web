'use client'

import { useState } from 'react'
import Link from 'next/link'

/* 헤더 — 로고 + 햄버거 메뉴 (우→좌 슬라이드) */
export default function Header() {
  const [isOpen, setIsOpen] = useState(false)

  const navLinks = [
    { href: '/', label: '홈' },
    { href: '/portfolio', label: '포트폴리오' },
    { href: '/contact', label: '문의' },
  ]

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-[70] bg-transparent">
        <div className="w-full px-4 lg:px-6 h-14 flex items-center justify-between">
          {/* 로고 */}
          <Link
            href="/"
            className="text-[1.694rem] font-extrabold italic tracking-tight transition-colors duration-200"
            style={{ color: '#ffffff' }}
            aria-label="THE EDIT 홈으로 이동"
            onClick={() => setIsOpen(false)}
          >
            the edit
          </Link>

          {/* 햄버거 버튼 */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            aria-label={isOpen ? '메뉴 닫기' : '메뉴 열기'}
            className="flex flex-col justify-center items-center w-8 h-8 gap-[5px] z-[60] relative"
          >
            <span
              className="block w-6 h-[2px] bg-white transition-all duration-300 origin-center"
              style={{ transform: isOpen ? 'translateY(7px) rotate(45deg)' : 'none' }}
            />
            <span
              className="block w-6 h-[2px] bg-white transition-all duration-300"
              style={{ opacity: isOpen ? 0 : 1 }}
            />
            <span
              className="block w-6 h-[2px] bg-white transition-all duration-300 origin-center"
              style={{ transform: isOpen ? 'translateY(-7px) rotate(-45deg)' : 'none' }}
            />
          </button>
        </div>
      </header>

      {/* 배경 오버레이 */}
      <div
        className="fixed inset-0 z-40 bg-black/40 backdrop-blur-sm transition-opacity duration-300"
        style={{ opacity: isOpen ? 1 : 0, pointerEvents: isOpen ? 'auto' : 'none' }}
        onClick={() => setIsOpen(false)}
      />

      {/* 사이드 메뉴 패널 — 오른쪽에서 왼쪽으로 슬라이드 */}
      <nav
        aria-label="주요 메뉴"
        className="fixed top-0 right-0 h-full w-64 z-50 bg-black/90 backdrop-blur-md transition-transform duration-400 ease-in-out"
        style={{ transform: isOpen ? 'translateX(0)' : 'translateX(100%)' }}
      >
        {/* 메뉴 상단 여백 */}
        <div className="pt-20 px-8">
          {/* 메뉴 링크 목록 */}
          <ul className="flex flex-col gap-6">
            {navLinks.map(({ href, label }, index) => (
              <li
                key={href}
                className="transition-all duration-300"
                style={{
                  opacity: isOpen ? 1 : 0,
                  transform: isOpen ? 'translateX(0)' : 'translateX(20px)',
                  transitionDelay: isOpen ? `${index * 80 + 150}ms` : '0ms',
                }}
              >
                <Link
                  href={href}
                  className="block text-[1.1rem] font-medium text-white/80 hover:text-white transition-colors duration-200 py-1 border-b border-white/10 pb-4"
                  onClick={() => setIsOpen(false)}
                >
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </nav>
    </>
  )
}
