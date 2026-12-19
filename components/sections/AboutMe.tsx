'use client'

import Image from 'next/image'
import { useCardLayout } from '@/components/ui/useCardLayout'
import Arrow from '@/components/ui/Arrow'
import Button from '@/components/ui/Button'

const photos = [
  { image: '/about_me/01-Book.png', title: 'Explore Horizons', alt: 'Reading a book by the lake' },
  { image: '/about_me/03-Practice.png', title: 'Realize Visions', alt: 'Showing two samples in class' },
  { image: '/about_me/02-Public Speaking.png', title: 'Make an Impact', alt: 'Speaking into a microphone on stage' },
  { image: '/about_me/impact-2026.webp', title: 'Celebrate Milestones', alt: 'Holding a certificate at IMPACT 2026' },
]

export default function AboutMe() {
  const album = useCardLayout<HTMLButtonElement>('photos', photos.length)

  return (
    <section id="about" aria-labelledby="about-title" className="section-space relative isolate flex min-h-[min(86svh,52rem)] items-center overflow-clip">
      <div className="page-width grid items-center justify-items-center gap-10 md:grid-cols-2 md:gap-[6%]">
        <div className="max-w-[38rem] justify-self-start">
          <h2 id="about-title" className="section-title mb-6">About Me</h2>
          <p className="text-[clamp(1.0625rem,1.5vw,1.45rem)] leading-relaxed text-graphite">
            I am a Computer Science undergraduate focused on turning original ideas into functional mobile applications, interactive web experiences, and automation workflows. I enjoy combining product thinking, interface design, and iterative implementation to explore new technologies and build practical digital products.
          </p>
          <div className="mt-6">
            <Button id="watch-intro" href="https://youtu.be/zxTlO0gLVGo">
              <svg aria-hidden="true" viewBox="0 0 24 24" className="size-5 fill-sun">
                <path d="M5 4a1.5 1.5 0 0 1 2.3-1.3l13 8a1.5 1.5 0 0 1 0 2.6l-13 8A1.5 1.5 0 0 1 5 20Z" />
              </svg>
              Watch my intro
            </Button>
          </div>
        </div>
        <div className="relative w-full max-w-[400px]">
          <div aria-hidden="true" className="absolute top-[8%] left-1/2 -z-10 aspect-square w-[108%] -translate-x-1/2 rounded-full bg-sun" />
          <button
            ref={album.stage}
            type="button"
            aria-label={`${photos[album.index].title}. ${photos[album.index].alt}. Show next photo`}
            className="relative isolate block aspect-[5/6] w-full cursor-pointer touch-pan-y rounded-2xl select-none before:absolute before:inset-x-[8%] before:top-[9%] before:bottom-[6%] before:-z-10 before:rounded-2xl before:bg-ink/15 before:blur-[18px]"
            {...album.gestures}
            onKeyDown={album.onKeyDown}
            onClick={() => album.move(1)}
          >
            {photos.map((photo, index) => (
              <span
                key={photo.image}
                aria-hidden={album.index !== index}
                style={album.position(index)}
                className="absolute top-[9%] left-[15%] flex h-5/6 w-[70%] flex-col rounded-xl bg-white p-[3%] outline-1 outline-black/10 will-change-transform"
              >
                <span className="relative flex-1 overflow-hidden rounded-md">
                  <Image src={photo.image} alt={photo.alt} fill sizes="(max-width: 440px) 60vw, 256px" draggable={false} className="object-cover" />
                </span>
                <span
                  data-caption
                  style={{ opacity: album.index === index ? 1 : 0 }}
                  className="grid h-[14%] place-items-center pt-1.5 font-display text-[clamp(1rem,4.2vw,1.25rem)] font-bold"
                >
                  {photo.title}
                </span>
              </span>
            ))}
          </button>
          <div className="mt-4 flex items-center justify-center gap-3 text-sm font-semibold text-graphite" aria-live="polite">
            <span className="sr-only">{photos[album.index].title}, photo</span>
            <span className="tabular-nums">{album.index + 1} / {photos.length}</span>
            <Arrow direction="drag" className="size-5" />
            <span>Tap or swipe</span>
          </div>
        </div>
      </div>
    </section>
  )
}
