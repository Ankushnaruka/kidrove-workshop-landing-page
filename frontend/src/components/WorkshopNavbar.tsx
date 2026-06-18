import { useEffect, useState } from 'react'

import { HeartIcon, SearchIcon, UserIcon } from './Icons'
import { Logo } from './Logo'

const navItems = ['Find Activities', 'Blog', 'Kidrove Go', 'FAQ', 'Get In Touch']

export function WorkshopNavbar() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isOpen, setIsOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => {
      setIsScrolled(window.scrollY > 24)
    }

    onScroll()
    window.addEventListener('scroll', onScroll)

    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    // lock body scroll when drawer open
    if (isOpen) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
    }

    return () => {
      document.body.style.overflow = ''
    }
  }, [isOpen])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  return (
    <>
      <header
        className={`sticky top-0 z-50 transition-all duration-300 ${isScrolled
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
            {/* Mobile menu toggle - visible on small screens */}
            <button
              type="button"
              onClick={() => setIsOpen(true)}
              className="inline-flex h-10 w-10 items-center justify-center rounded-md bg-white/0 text-slate-700 transition hover:bg-slate-100 lg:hidden"
              aria-label="Open menu"
            >
              <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M4 7h16M4 12h16M4 17h16" />
              </svg>
            </button>

            <button
              type="button"
              className="grid h-11 w-11 place-items-center rounded-full bg-brand-pink text-white transition hover:-translate-y-0.5 hover:shadow-lg"
              aria-label="Search"
            >
              <SearchIcon className="h-5 w-5" />
            </button>
            <button
              type="button"
              className={`hidden rounded-full p-2 transition sm:block ${isScrolled ? 'text-white' : 'text-brand-pink'
                }`}
              aria-label="Favorites"
            >
              <HeartIcon className="h-5 w-5" />
            </button>
            <button
              type="button"
              className={`hidden items-center gap-2 rounded-full px-5 py-3 text-base font-semibold transition hover:-translate-y-0.5 lg:inline-flex ${isScrolled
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

      {/* MOVED OUTSIDE OF HEADER 
        This prevents the header's backdrop-blur from trapping the fixed layout.
      */}
      <div
        aria-hidden={!isOpen}
        className={`fixed inset-0 z-[999] ${isOpen ? 'pointer-events-auto' : 'pointer-events-none'
          }`}
      >
        {/* Dark overlay */}
        <div
          onClick={() => setIsOpen(false)}
          className={`absolute inset-0 z-40 bg-black/60 transition-opacity duration-300 ${isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'
            }`}
        />

        {/* Drawer */}
        <aside
          className={`absolute right-0 top-0 h-full w-[320px] max-w-full z-50 bg-white shadow-2xl transition-transform duration-300 ${isOpen ? 'translate-x-0' : 'translate-x-full'}`}
        >
          <div className="flex items-center justify-between border-b px-4 py-4">
            <a
              href="#top"
              onClick={() => setIsOpen(false)}
              className="shrink-0"
            >
              <Logo compact />
            </a>

            <button
              aria-label="Close menu"
              onClick={() => setIsOpen(false)}
              className="flex h-10 w-10 items-center justify-center rounded-full bg-brand-teal text-white"
            >
              <svg
                className="h-5 w-5"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M18 6L6 18M6 6l12 12" />
              </svg>
            </button>
          </div>

          <nav className="flex h-[calc(100%-80px)] flex-col px-6 py-6">
            {navItems.map((item) => (
              <a
                key={item}
                href={item === 'FAQ' ? '#faq' : '#overview'}
                onClick={() => setIsOpen(false)}
                className="py-4 text-lg font-semibold text-slate-800 transition hover:text-brand-teal"
              >
                {item}
              </a>
            ))}

            <div className="mt-auto pt-6">
              <button
                type="button"
                className="flex w-full items-center justify-center gap-2 rounded-full bg-brand-teal px-5 py-4 text-base font-semibold text-white shadow-lg"
              >
                <UserIcon className="h-5 w-5" />
                Login / Register
              </button>
            </div>
          </nav>
        </aside>
      </div>
    </>
  )
}