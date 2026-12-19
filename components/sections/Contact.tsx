import GitHubIcon from '@/components/ui/GitHubIcon'

const SOCIALS = [
  {
    id: 'c-github',
    label: 'GitHub',
    href: 'https://github.com/ajmaaaa',
    icon: <GitHubIcon className="size-5" />,
  },
  {
    id: 'c-linkedin',
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/in/meyky-ajmariadi-61802233b/',
    icon: (
      <svg className="size-5" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.32 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.79M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z"/>
      </svg>
    )
  },
  {
    id: 'c-instagram',
    label: 'Instagram',
    href: 'https://www.instagram.com/ajmaaa._/',
    icon: (
      <svg className="size-5" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M7.8 2h8.4C19.4 2 22 4.6 22 7.8v8.4a5.8 5.8 0 0 1-5.8 5.8H7.8C4.6 22 2 19.4 2 16.2V7.8A5.8 5.8 0 0 1 7.8 2m-.2 2A3.6 3.6 0 0 0 4 7.6v8.8A3.6 3.6 0 0 0 7.6 20h8.8a3.6 3.6 0 0 0 3.6-3.6V7.6A3.6 3.6 0 0 0 16.4 4H7.6m9.65 1.5a1.25 1.25 0 1 1 0 2.5 1.25 1.25 0 0 1 0-2.5M12 7a5 5 0 0 1 5 5 5 5 0 0 1-5 5 5 5 0 0 1-5-5 5 5 0 0 1 5-5m0 2a3 3 0 0 0-3 3 3 3 0 0 0 3 3 3 3 0 0 0 3-3 3 3 0 0 0-3-3z"/>
      </svg>
    )
  },
]

export default function Contact() {
  return (
    <section id="contact" aria-labelledby="contact-title" className="relative isolate flex min-h-[min(88svh,52rem)] flex-col overflow-clip bg-ink text-white">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 bg-[url('/art/wave.webp')] bg-cover bg-center opacity-25 invert mix-blend-screen" />
      <div className="page-width section-space grid flex-1 content-center items-center gap-12 lg:grid-cols-2 lg:gap-20">
        <div className="max-w-xl">
          <h2 id="contact-title" className="section-title text-white">Get in touch<span className="text-sun">.</span></h2>
          <p className="mt-6 text-lg leading-relaxed text-paper lg:text-xl">
            An Informatics Engineering student passionate about creating innovative digital experiences. Always enthusiastic about learning new technologies, solving complex problems, and open to exciting collaborations.
          </p>
          <dl className="mt-8 flex flex-wrap gap-6 sm:gap-12 [&_dt]:mb-1 [&_dt]:text-sun">
            <div>
              <dt className="font-bold">Location</dt>
              <dd>Tanjung Pinang, ID</dd>
            </div>
            <div>
              <dt className="font-bold">Timezone</dt>
              <dd>GMT +7 (WIB)</dd>
            </div>
          </dl>
        </div>
        <div className="grid gap-9 lg:justify-self-center">
          <div className="flex flex-col items-start gap-4">
            <h3 className="font-display text-3xl font-extrabold">Say hello</h3>
            <a
              href="https://mail.google.com/mail/?view=cm&fs=1&to=ajmaaa.dev@gmail.com"
              target="_blank"
              rel="noopener noreferrer"
              id="contact-email"
              className="flex items-center gap-3 font-bold underline-offset-4 hover:underline sm:text-xl"
            >
              <span className="grid size-11 place-items-center text-sun">
                <svg className="size-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75" />
                </svg>
              </span>
              ajmaaa.dev@gmail.com
            </a>
            <a
              href="https://wa.me/6281266846453"
              id="contact-whatsapp"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 font-bold underline-offset-4 hover:underline sm:text-xl"
            >
              <span className="grid size-11 place-items-center text-sun">
                <svg className="size-5" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                      <path d="M12.004 2C6.48 2 2 6.48 2 12.004c0 1.76.46 3.42 1.26 4.88L2 22l5.3-.98c1.4.74 3 1.15 4.7 1.15 5.52 0 10-4.48 10-10C22.004 6.48 17.52 2 12.004 2zm5.72 13.98c-.24.68-1.2 1.24-1.64 1.3-.44.06-.98.1-2.92-.66-2.48-.98-4.08-3.5-4.2-3.66-.12-.16-1.02-1.36-1.02-2.6 0-1.24.64-1.84.86-2.08.22-.24.48-.3.64-.3.16 0 .32 0 .46.02.14.02.34-.04.52.4.18.44.62 1.5.68 1.62.06.12.1.26.02.42-.08.16-.18.26-.3.4-.12.14-.26.3-.38.4-.14.12-.28.26-.12.54.16.28.72 1.18 1.54 1.9.18.16.36.32.54.46.3.26.46.22.64.02.18-.2.8-1 .98-1.32.18-.32.36-.26.6-.16.24.1 1.54.72 1.8.84.26.12.44.18.5.3.06.12.06.68-.18 1.36z"/>
                </svg>
              </span>
              0812-6684-6453
            </a>
          </div>
          <div>
            <h3 className="mb-4 font-display text-3xl font-extrabold">Follow me</h3>
            <div className="flex flex-wrap gap-x-6 gap-y-2">
              {SOCIALS.map(({ id, href, label, icon }) => (
                <a key={id} id={id} href={href} target="_blank" rel="noopener noreferrer" className="flex min-h-11 items-center gap-2 font-bold transition-colors hover:text-sun">
                  {icon}
                  {label}
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
      <footer className="page-width flex flex-wrap justify-between gap-2 py-6 text-sm text-white/80">
        <p>© 2026 Meyky Ajmariadi</p>
        <p>Crafted with code &amp; art</p>
      </footer>
    </section>
  )
}
