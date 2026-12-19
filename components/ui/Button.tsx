import type { ReactNode } from 'react'
import Arrow from './Arrow'
import GitHubIcon from './GitHubIcon'

interface ButtonProps {
  id?: string
  href: string
  children: ReactNode
  download?: boolean
}

export default function Button({ id, href, children, download }: ButtonProps) {
  const repository = href.startsWith('https://github.com/')
  const colors = repository ? 'bg-[#1f2328] text-white hover:bg-[#32383f]' : download ? 'bg-white text-ink' : 'bg-ink text-white'
  return (
    <a
      id={id}
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={`inline-flex min-h-12 items-center justify-center gap-3 rounded-2xl px-[clamp(1rem,2.1vw,2.4rem)] py-3 text-[clamp(1rem,1.24vw,1.3rem)] font-bold whitespace-nowrap shadow-control transition-transform select-none hover:-translate-y-1 active:translate-y-0 lg:min-h-[clamp(3.25rem,4vw,4.5rem)] lg:rounded-[1.25rem] ${colors}`}
    >
      {repository && <GitHubIcon className="size-6" />}
      {children}
      {!repository && <Arrow direction={download ? 'download' : 'out'} className={`size-[1.1em] ${download ? '' : 'text-sun'}`} />}
    </a>
  )
}
