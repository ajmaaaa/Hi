'use client'

import { projects } from '@/lib/projects'
import { useCardLayout } from '@/components/ui/useCardLayout'
import Navbar from '@/components/layout/Navbar'
import HeroPortfolio from '@/components/sections/HeroPortfolio'
import AboutMe from '@/components/sections/AboutMe'
import Portfolio from '@/components/sections/Portfolio'
import TechStack from '@/components/sections/TechStack'
import Contact from '@/components/sections/Contact'

export default function Home() {
  const deck = useCardLayout('projects', projects.length)

  return (
    <>
      <Navbar />
      <main>
        <HeroPortfolio onSelect={deck.jump} />
        <AboutMe />
        <Portfolio deck={deck} />
        <TechStack />
        {/* Keep certificates off the page until verified credentials are available. */}
        <Contact />
      </main>
    </>
  )
}
