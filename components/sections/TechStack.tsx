'use client'

import Arrow from '@/components/ui/Arrow'
import SkillPill from '@/components/ui/SkillPill'
import { useCardLayout } from '@/components/ui/useCardLayout'
import styles from './TechStack.module.css'

const categories = [
  {
    id: 'web',
    title: 'Web Dev',
    subtitle: 'Frontend & backend',
    skills: ['Next.js', 'React', 'TypeScript', 'Tailwind', 'Node.js', 'Postgres', 'Docker', 'Git', 'GitHub'],
  },
  {
    id: 'design',
    title: 'UI/UX Design',
    subtitle: 'Prototype & brand',
    skills: ['Figma', 'Canva'],
  },
  {
    id: 'systems',
    title: 'OS & Env',
    subtitle: 'System & tools',
    skills: ['Arch', 'Linux', 'Debian', 'Ubuntu', 'Fedora', 'Hyprland', 'SwayFX'],
  },
  {
    id: 'automation',
    title: 'Automation',
    subtitle: 'Workflows',
    skills: ['n8n', 'Python', 'Hermes', 'OpenClaw', 'Obsidian'],
  },
  {
    id: 'mobile',
    title: 'App Dev',
    subtitle: 'Mobile & desktop',
    skills: ['React Native', 'Flutter', 'Expo', 'Android', 'Unity', 'Rust'],
  },
]

export default function TechStack() {
  const rail = useCardLayout('tech', categories.length, 3)

  return (
    <section id="techstack" tabIndex={-1} className={styles.section} aria-labelledby="tech-title" onKeyDown={rail.onKeyDown}>
      <div className="page-width flex max-w-[66rem] items-center justify-between gap-2">
        <h2 id="tech-title" className="section-title max-md:text-[clamp(1.95rem,9.3vw,2.8rem)]">Tech Stack</h2>
        <div className="flex gap-3 md:gap-5 xl:gap-6">
          <button type="button" aria-label="Previous tech stack" className="circle-control" onClick={() => rail.move(-1)}>
            <Arrow direction="left" className="size-6 md:size-7" />
          </button>
          <button type="button" aria-label="Next tech stack" className="circle-control is-next" onClick={() => rail.move(1)}>
            <Arrow direction="right" className="size-6 md:size-7" />
          </button>
        </div>
      </div>
      <div className={styles.window}>
        <div ref={rail.stage} className={styles.track}>
          {categories.map(({ id, title, subtitle, skills }, index) => {
            const slot = rail.slot(index)
            const visible = Math.abs(slot) <= 1
            return (
              <article
                key={id}
                className={styles.card}
                style={rail.position(index)}
                aria-hidden={!visible || (rail.compact && slot !== 0)}
                data-center={slot === 0}
                {...rail.gestures}
                onClick={() => { if (visible && slot) rail.move(slot) }}
              >
                <div className={styles.cover}>
                  <img src={`/tech/covers/${id}.webp`} alt="" width="600" height="320" loading="lazy" draggable={false} />
                  <h3 className="font-display font-extrabold">{title}</h3>
                  <p>{subtitle}</p>
                </div>
                <ul className={styles.skills}>
                  {skills.map(label => <SkillPill key={label} label={label} />)}
                </ul>
              </article>
            )
          })}
        </div>
      </div>
      <div className="flex justify-center">
        {categories.map(({ id, title }, index) => (
          <button
            key={id}
            type="button"
            aria-current={rail.index === index ? 'true' : undefined}
            aria-label={`Show ${title}`}
            className="group grid h-11 w-7 cursor-pointer place-items-center rounded-full"
            onClick={() => rail.select(index)}
          >
            <span className="size-2 rounded-full bg-ink/30 group-hover:bg-graphite group-aria-current:size-3 group-aria-current:bg-ink" />
          </button>
        ))}
      </div>
      <p className="sr-only" aria-live="polite">{categories[rail.index].title}, {rail.index + 1} of {categories.length}</p>
    </section>
  )
}
