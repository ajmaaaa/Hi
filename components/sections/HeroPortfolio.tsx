import Object3DViewer from '@/components/3d/Object3DViewer'
import Arrow from '@/components/ui/Arrow'
import Button from '@/components/ui/Button'
import { projects } from '@/lib/projects'
import styles from './HeroPortfolio.module.css'

const featuredProjects = projects.slice(0, 3)

export default function HeroPortfolio({ onSelect }: { onSelect: (index: number) => void }) {
  return (
    <section id="hero" aria-labelledby="hero-title" className={styles.hero}>
      <div className={styles.stage}>
        <div className={styles.intro}>
          <p>Hi, I am Meyky</p>
          <h1 id="hero-title" className="font-display font-extrabold">
            Digital Product<br />Builder.
          </h1>
          <div className={styles.actions}>
            <Button id="btn-hire-me" href="https://mail.google.com/mail/?view=cm&fs=1&to=ajmaaa.dev@gmail.com">Hire Me</Button>
            <Button id="btn-download-cv" href="/cv.pdf" download>Download CV</Button>
          </div>
        </div>
        <div className={styles.portrait}>
          <Object3DViewer />
        </div>
        <nav className={styles.previews} aria-label="Featured projects">
          {featuredProjects.map(({ id, title, category }, index) => (
            <a
              key={id}
              href="#portfolio"
              className={styles.preview}
              onClick={event => {
                if (!event.metaKey && !event.ctrlKey && !event.shiftKey && !event.altKey) onSelect(index)
              }}
            >
              <strong className="font-display font-extrabold">{title}</strong>
              <span>{category}</span>
              <span className={styles.arrow}><Arrow direction="out" className="size-[55%]" /></span>
              <img src={`/projects/previews/${id}.webp`} width="520" height="476" alt="" draggable={false} />
            </a>
          ))}
        </nav>
      </div>
    </section>
  )
}
