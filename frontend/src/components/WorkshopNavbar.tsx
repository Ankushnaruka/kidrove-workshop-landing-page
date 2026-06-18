import { useEffect, useState } from 'react'

import { HeartIcon, SearchIcon, UserIcon } from './Icons'
import { Logo } from './Logo'

const navItems = ['Find Activities', 'Blog', 'Kidrove Go', 'FAQ', 'Get In Touch']

export function WorkshopNavbar() {
  const [isScrolled, setIsScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => {
      setIsScrolled(window.scrollY > 24)
    }

    onScroll()
    window.addEventListener('scroll', onScroll)

    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'border-b border-black/5 bg-brand-teal/95 text-white shadow-[0_18px_48px_rgba(16,122,117,0.18)] backdrop-blur'
          : 'bg-white/95 text-slate-900 shadow-[0_12px_40px_rgba(15,23,42,0.06)] backdrop-blur'
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-6 px-4 py-4 sm:px-6 lg:px-8">
        <a href="#top" className="shrink-0">
          <Logo compact />
        </a>

        <nav className="hidden items-center gap-10 text-[1.05rem] font-semibold lg:flex">
          {navItems.map((item) => (
            <a
              key={item}
              href={item === 'FAQ' ? '#faq' : '#overview'}
              className="transition hover:opacity-70"
            >
              {item}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <button
            type="button"
            className="grid h-11 w-11 place-items-center rounded-full bg-brand-pink text-white transition hover:-translate-y-0.5 hover:shadow-lg"
            aria-label="Search"
          >
            <SearchIcon className="h-5 w-5" />
          </button>
          <button
            type="button"
            className={`hidden rounded-full p-2 transition sm:block ${
              isScrolled ? 'text-white' : 'text-brand-pink'
            }`}
            aria-label="Favorites"
          >
            <HeartIcon className="h-5 w-5" />
          </button>
          <button
            type="button"
            className={`inline-flex items-center gap-2 rounded-full px-5 py-3 text-base font-semibold transition hover:-translate-y-0.5 ${
              isScrolled
                ? 'bg-white text-brand-teal hover:shadow-lg'
                : 'bg-brand-teal text-white hover:shadow-[0_18px_30px_rgba(16,122,117,0.25)]'
            }`}
          >
            <UserIcon className="h-5 w-5" />
            Login
          </button>
        </div>
      </div>
    </header>
  )
}
