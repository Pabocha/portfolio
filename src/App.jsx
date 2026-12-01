import { useCallback, useRef, useState } from 'react'
import { ThemeProvider } from './context/ThemeContext'
import { useProjectHash } from './hooks/useProjectHash'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Projects from './components/Projects'
import ProjectDialog from './components/ProjectDialog'
import Skills from './components/Skills'
import Experience from './components/Experience'
import About from './components/About'
import Contact from './components/Contact'
import Footer from './components/Footer'

export default function App() {
  const { project, open, close } = useProjectHash()
  // Un seul filtre à la fois : un type de projet ou une compétence.
  const [filter, setFilter] = useState({ kind: null, skill: null })
  const projectsRef = useRef(null)

  const showSkill = useCallback((skill) => {
    setFilter({ kind: null, skill })
    projectsRef.current?.focus({ preventScroll: true })
    projectsRef.current?.scrollIntoView()
  }, [])

  return (
    <ThemeProvider>
      <a
        href="#projets"
        className="sr-only z-50 rounded-lg bg-sun px-4 py-2 font-semibold text-night focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
      >
        Aller aux projets
      </a>
      <Navbar />
      <main>
        <Hero onOpen={open} />
        <Projects ref={projectsRef} filter={filter} onFilter={setFilter} onOpen={open} />
        <Skills onSelect={showSkill} />
        <Experience onOpen={open} />
        <About />
        <Contact />
      </main>
      <Footer />
      {project && <ProjectDialog key={project.slug} project={project} onOpen={open} onClose={close} />}
    </ThemeProvider>
  )
}
