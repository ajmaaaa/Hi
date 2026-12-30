'use client'

import { useEffect, useState, type CSSProperties } from 'react'
import Arrow from '@/components/ui/Arrow'
import Button from '@/components/ui/Button'
import type { CardLayout } from '@/components/ui/useCardLayout'
import { projects } from '@/lib/projects'
import { fredoka } from '@/styles/fonts'
import styles from './Portfolio.module.css'

type Project = (typeof projects)[number]

// Each strip hinges on its neighbour so the sheet curls around the spine.
const stripCount = 16

function PageStrip({ index = 0 }: { index?: number }) {
  return (
    <span className={styles.strip} style={{ '--strip': index } as CSSProperties}>
      {index + 1 < stripCount && <PageStrip index={index + 1} />}
    </span>
  )
}

function FlipbookPreview() {
  const [turned, setTurned] = useState(true)
  return (
    <button
      type="button"
      className={styles.book}
      aria-label="Flip page in Forest Motion"
      aria-pressed={turned}
      onClick={() => setTurned(value => !value)}
    >
      <span className={styles.spread} style={{ '--strips': stripCount } as CSSProperties} aria-hidden="true">
        <img src="/projects/previews/forest-14.webp" width="672" height="840" loading="lazy" draggable={false} alt="" />
        <img src="/projects/previews/forest-right.webp" width="672" height="840" loading="lazy" draggable={false} alt="" />
        <PageStrip />
        {/* A continuous surface at rest avoids seams from subpixel 3D rasterization. */}
        <span className={styles.print} />
      </span>
      <span className={styles.flipHint}>
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="size-[1.2em]" aria-hidden="true">
          <path d="m8 4-5 5 5 5M3 9h12a6 6 0 0 1 0 12h-2" />
        </svg>
        Flip page
      </span>
    </button>
  )
}

const aeroCityVideo = 'nKFNbxJKAs8'

function CityPreview({ watching }: { watching: boolean }) {
  const [night, setNight] = useState(false)
  const image = `/projects/aerocity/${night ? 'night' : 'day'}.webp`

  if (watching) {
    return (
      <iframe
        className={styles.player}
        title="AeroCity Pathfinding video preview"
        src={`https://www.youtube-nocookie.com/embed/${aeroCityVideo}?autoplay=1&playsinline=1&rel=0`}
        allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
        referrerPolicy="strict-origin-when-cross-origin"
        allowFullScreen
      />
    )
  }

  return (
    <>
      <div className={styles.cityScene} data-card-static>
        <img src={image} width="1600" height="1440" loading="lazy" draggable={false}
          alt={`AeroCity’s port, rail line and city center ${night ? 'at night' : 'in daylight'}`} />
      </div>
      <button type="button" className={styles.timeSwitch} onClick={() => setNight(value => !value)}>
        <svg aria-hidden="true" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" fill="none">
          {night ? (
            <>
              <circle cx="12" cy="12" r="4" />
              <path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5" />
            </>
          ) : <path d="M20.5 14.5a9 9 0 0 1-11-11 9 9 0 1 0 11 11Z" />}
        </svg>
        {night ? 'Day view' : 'Night view'}
      </button>
    </>
  )
}

function ProjectPreview({ project, watching }: { project: Project; watching: boolean }) {
  if ('screenshot' in project) {
    return (
      <div className={styles.screenshot} data-card-static>
        <img {...project.screenshot} loading="lazy" draggable={false} />
      </div>
    )
  }
  switch (project.id) {
    case 'nalara':
      return (
        <div className={styles.nalaraScene}>
          <div className={styles.laptop}>
            <img src="/projects/nalara/dashboard.webp" width="1800" height="1250" loading="lazy" alt="Nalara dashboard with courses and weekly study progress" />
          </div>
          <img className={styles.mobileView} src="/projects/nalara/mobile.webp" width="780" height="1688" loading="lazy" alt="Nalara on Android in dark mode" />
          <img className={styles.nala} src="/projects/nalara/nala.svg" width="400" height="400" loading="lazy" alt="Nala, the blue owl, reading a book" />
          <img className={styles.octo} src="/projects/nalara/octo.svg" width="400" height="400" loading="lazy" alt="Octo, the orange octopus, waving" />
        </div>
      )
    case 'scretor':
      return (
        <div className={styles.comic}>
          <img className={styles.screen} src="/projects/scretor/reader.webp" loading="lazy" alt="Scretor displaying a translation over a Korean comic" width="720" height="1605" />
          <div className={styles.sourceBubble}>
            <svg aria-hidden="true" className={styles.balloonOutline} viewBox="0 0 100 62">
              <path vectorEffect="non-scaling-stroke" d="M99 31C99 14.4 77 1 50 1S1 14.4 1 31s22 30 49 30c7 0 13.5-.9 19.5-2.5 5.2 4.5 11.5 7.2 19.5 8.5-4.9-4.2-8.1-8.4-9.5-12.2C91.4 49.3 99 40.7 99 31Z" />
            </svg>
            <img src="/projects/scretor/korean.webp" width="288" height="94" lang="ko" alt="그리고 오직 나만이 살아남았다." loading="lazy" />
          </div>
          <div className={styles.translationBubble}>
            <svg aria-hidden="true" className={styles.balloonOutline} viewBox="0 0 100 71.43">
              <path vectorEffect="non-scaling-stroke" d="M1 35.7c0-10.1 6.1-19.1 15.9-25.4-2.9-5.2-4.8-11.7-5.6-18.7C17.3-2.7 23 1.4 30.8 3.8 36.7 2 43.2 1 50 1c27.1 0 49 15.6 49 34.7S77.1 70.4 50 70.4 1 54.8 1 35.7Z" />
            </svg>
            And I was the only one who survived.
          </div>
        </div>
      )
    case 'aerocity':
      return <CityPreview watching={watching} />
    case 'flipbook':
      return <FlipbookPreview />
  }
}

function ProjectDetails({ project, active }: { project: Project; active: boolean }) {
  const [watching, setWatching] = useState(false)

  // The deck keeps inactive cards mounted. Never resume a previous playback on return.
  useEffect(() => {
    if (!active) setWatching(false)
  }, [active])

  return (
    <>
      <div className={styles.art} id={`${project.id}-preview`}>
        <ProjectPreview project={project} watching={active && watching} />
      </div>
      <div className={styles.copy}>
        <div className={styles.identity}>
          <div>
            <p>
              {'icon' in project && <img src={project.icon} alt="" width="80" height="80" loading="lazy" />}
              {project.category}
            </p>
            <h3 className={project.id === 'nalara' ? fredoka.className : 'font-display font-extrabold'}>
              {project.id === 'scretor' ? <>Scretor <span>Translator</span></> : project.title}
            </h3>
          </div>
        </div>
        <div className={styles.details}>
          <p>{project.description}</p>
          <ul>
            {project.tags.map(tag => <li key={tag}>{tag}</li>)}
          </ul>
          {project.id === 'aerocity' ? (
            <div className={styles.previewActions}>
              <button
                type="button"
                aria-expanded={watching}
                aria-controls="aerocity-preview"
                onClick={() => setWatching(value => !value)}
              >
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  {watching
                    ? <path d="M6 6l12 12M6 18 18 6" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
                    : <path d="M6 4a1 1 0 0 1 1.5-.86l13 8a1 1 0 0 1 0 1.72l-13 8A1 1 0 0 1 6 20Z" fill="currentColor" />}
                </svg>
                {watching ? 'Close preview' : 'Watch preview'}
              </button>
              {watching
                ? <Button href={`https://youtu.be/${aeroCityVideo}`}>Open on YouTube</Button>
                : <Button href={project.url}>{project.action}</Button>}
            </div>
          ) : project.url && <Button href={project.url}>{project.action}</Button>}
        </div>
      </div>
    </>
  )
}

export default function Portfolio({ deck }: { deck: CardLayout }) {
  return (
    <section id="portfolio" tabIndex={-1} aria-labelledby="portfolio-title" className={styles.section} onKeyDown={deck.onKeyDown}>
      <div className={styles.heading}>
        <h2 id="portfolio-title" className="section-title">Projects &amp; Experiences</h2>
        <div className="flex shrink-0 items-center gap-3 sm:gap-5">
          <span aria-live="polite" className="hidden text-lg font-bold tabular-nums sm:block">
            <span className="sr-only">{projects[deck.index].title}, project </span>{deck.index + 1} / {projects.length}
          </span>
          <button type="button" aria-label="Previous project" className="circle-control" onClick={() => deck.move(-1)}>
            <Arrow direction="left" className="size-6" />
          </button>
          <button type="button" aria-label="Next project" className="circle-control is-next" onClick={() => deck.move(1)}>
            <Arrow direction="right" className="size-6" />
          </button>
        </div>
      </div>
      <div
        ref={deck.stage}
        className={styles.deck}
        {...deck.gestures}
        onClick={event => {
          if (!(event.target as Element).closest('a, button, [data-card-static]')) deck.move(1)
        }}
      >
        {projects.map((project, index) => (
          <article
            key={project.id}
            className={`${styles.card} ${styles[project.id]}`}
            style={deck.position(index)}
            inert={deck.index !== index}
            aria-hidden={deck.index !== index}
          >
            <ProjectDetails project={project} active={deck.index === index} />
          </article>
        ))}
      </div>
      <p className="mt-6 text-center font-semibold tabular-nums sm:hidden" aria-live="polite">
        <span className="sr-only">{projects[deck.index].title}, project </span>{deck.index + 1} / {projects.length}
      </p>
    </section>
  )
}
