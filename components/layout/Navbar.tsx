'use client'

import { useRef } from 'react'
import Arrow from '@/components/ui/Arrow'

const NAV_ITEMS = [
  { label: 'About', id: 'about' },
  { label: 'Projects', id: 'portfolio' },
  { label: 'Tech Stack', id: 'techstack' },
  { label: 'Contact', id: 'contact' },
]

export default function Navbar() {
  const menu = useRef<HTMLDetailsElement>(null)

  function closeMenu() {
    if (menu.current) menu.current.open = false
  }

  return (
    <header className="fixed inset-x-0 top-0 z-50 bg-paper/85 backdrop-blur-xl" onBlur={event => {
      if (!event.currentTarget.contains(event.relatedTarget)) closeMenu()
    }}>
      <div className="page-width flex h-(--header-height) items-center justify-between">
        <a href="#hero" onClick={closeMenu} className="font-display text-[1.55rem] leading-none font-extrabold md:text-[clamp(1.6rem,2.1vw,2rem)]">
          Portofolio
        </a>
        <nav className="hidden items-center gap-[clamp(2rem,4.2vw,4.75rem)] md:flex" aria-label="Main navigation">
          {NAV_ITEMS.map(({ label, id }) => (
            <a key={id} id={`nav-${id}`} href={`#${id}`} className="group flex items-center gap-2 py-3 text-[clamp(.95rem,1.12vw,1.125rem)] font-semibold underline-offset-4 hover:underline">
              {label}
              {id === 'contact' && <Arrow direction="out" className="size-5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />}
            </a>
          ))}
        </nav>
        <details ref={menu} className="group md:hidden" onKeyDown={event => {
          if (event.key === 'Escape') {
            closeMenu()
            menu.current?.querySelector('summary')?.focus()
          }
        }}>
          <summary aria-label="Toggle navigation menu" className="flex size-11 cursor-pointer list-none items-center justify-center rounded-full group-open:bg-ink group-open:text-white [&::-webkit-details-marker]:hidden">
            <svg width="28" height="28" viewBox="0 0 28 28" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" aria-hidden="true">
              <path className="group-open:hidden" d="M2 10h24M2 18h24" />
              <path className="hidden group-open:block" d="M7 7l14 14M7 21 21 7" />
            </svg>
          </summary>
          <nav aria-label="Mobile navigation" className="absolute inset-x-4 top-full grid grid-cols-2 gap-1 rounded-2xl bg-white p-3 shadow-card">
            {NAV_ITEMS.map(({ label, id }) => (
              <a key={id} href={`#${id}`} onClick={closeMenu} className="rounded-xl px-4 py-3 font-semibold hover:bg-sun">{label}</a>
            ))}
          </nav>
        </details>
      </div>
    </header>
  )
}
