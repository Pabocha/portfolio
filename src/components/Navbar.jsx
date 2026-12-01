import { useEffect, useState } from 'react'
import Icon from './Icon'
import ThemeToggle from './ThemeToggle'

const links = [
  ['projets', 'Projets'],
  ['competences', 'Compétences'],
  ['parcours', 'Parcours'],
  ['a-propos', 'À propos'],
]

/** Section actuellement à l'écran, pour situer le lecteur dans le menu. */
function useActiveSection() {
  const [active, setActive] = useState(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((entry) => entry.isIntersecting && setActive(entry.target.id)),
      { rootMargin: '-35% 0px -60% 0px' },
    )
    document.querySelectorAll('main > section[id]').forEach((section) => observer.observe(section))
    return () => observer.disconnect()
  }, [])

  return active
}

export default function Navbar() {
  const active = useActiveSection()
  const [open, setOpen] = useState(false)

  useEffect(() => {
    if (!open) return undefined
    const onKeyDown = (event) => event.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [open])

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-page">
      <div className="wrap flex h-16 items-center justify-between gap-6">
        <a href="#accueil" className="text-xl font-extrabold tracking-tight">
          Pablo.dev
        </a>

        <nav aria-label="Navigation principale" className="hidden lg:block">
          <ul className="flex gap-1">
            {links.map(([id, label]) => (
              <li key={id}>
                <a
                  href={`#${id}`}
                  aria-current={active === id ? 'true' : undefined}
                  className={`flex h-16 items-center border-b-[3px] px-3 font-medium transition-colors ${
                    active === id ? 'border-brand text-ink' : 'border-transparent text-muted hover:text-ink'
                  }`}
                >
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <ThemeToggle />
          <a href="#contact" className="btn btn-brand max-sm:hidden">
            Me contacter
          </a>
          <button
            type="button"
            className="icon-btn lg:hidden"
            aria-expanded={open}
            aria-controls="menu-mobile"
            aria-label={open ? 'Fermer le menu' : 'Ouvrir le menu'}
            onClick={() => setOpen(!open)}
          >
            <Icon name={open ? 'close' : 'menu'} size={24} />
          </button>
        </div>
      </div>

      {open && (
        <nav
          id="menu-mobile"
          aria-label="Navigation principale"
          className="absolute inset-x-0 top-full border-b border-line bg-page lg:hidden"
        >
          <ul className="wrap pb-4 pt-2">
            {[...links, ['contact', 'Me contacter']].map(([id, label]) => (
              <li key={id} className="border-b border-line last:border-0">
                <a href={`#${id}`} onClick={() => setOpen(false)} className="block py-3.5 text-lg font-semibold">
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  )
}
