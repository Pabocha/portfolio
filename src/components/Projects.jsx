import { useState } from 'react'
import { kindLabels, kinds, projects } from '../data/projects'
import { usesSkill } from '../data/profile'
import Icon from './Icon'
import ProjectCover from './ProjectCover'

// Projet mis en avant et deux rangées ; le reste s'ouvre à la demande.
const INITIAL_COUNT = 7

const filters = [
  { kind: null, label: 'Tous', count: projects.length },
  ...Object.entries(kinds).map(([kind, label]) => ({
    kind,
    label,
    count: projects.filter((project) => project.kind === kind).length,
  })),
]

function ProjectItem({ project, featured, onOpen }) {
  return (
    <li className={featured ? 'sm:col-span-2 lg:col-span-3' : ''}>
      <article
        className={`group relative ${featured ? 'grid items-center gap-x-10 gap-y-5 lg:grid-cols-[1.45fr_1fr]' : ''}`}
      >
        <div className="overflow-hidden rounded-xl border border-line">
          <ProjectCover project={project} />
        </div>
        <div className={featured ? '' : 'mt-5'}>
          <h3 className={featured ? 'text-3xl' : 'text-xl'}>
            {/* Le bouton couvre toute la fiche. */}
            <button
              type="button"
              onClick={() => onOpen(project.slug)}
              className="text-left decoration-sun decoration-[3px] underline-offset-4 after:absolute after:inset-0 group-hover:underline"
            >
              {project.title}
            </button>
          </h3>
          <p className="mt-1 font-medium text-brand">
            {kindLabels[project.kind]}
            {project.status === 'En développement' && ', en développement'}
            {project.status === 'Application interne' && ' interne'}
          </p>
          <p className={`mt-3 max-w-[38rem] text-muted ${featured ? 'text-lg' : ''}`}>{project.summary}</p>
          <p className="mt-3 text-sm text-muted">{project.tech.slice(0, 4).join(', ')}</p>
        </div>
      </article>
    </li>
  )
}

export default function Projects({ ref, filter, onFilter, onOpen }) {
  const { kind, skill } = filter
  const visible = projects.filter((project) => (skill ? usesSkill(project, skill) : !kind || project.kind === kind))
  const unfiltered = !kind && !skill
  const [expanded, setExpanded] = useState(false)
  const shown = unfiltered && !expanded ? visible.slice(0, INITIAL_COUNT) : visible

  return (
    <section id="projets" ref={ref} tabIndex={-1} className="section outline-none">
      <div className="wrap">
        <h2 className="section-title">Projets</h2>
        <p className="mt-3 max-w-[38rem] text-lg text-muted">
          Ouvrez un projet pour voir les écrans, les technologies et les liens.
        </p>

        <div className="mt-8 flex flex-wrap gap-2" role="group" aria-label="Filtrer les projets">
          {filters.map((item) => {
            const pressed = !skill && kind === item.kind
            return (
              <button
                key={item.label}
                type="button"
                aria-pressed={pressed}
                onClick={() => onFilter({ kind: item.kind, skill: null })}
                className={`min-h-[2.75rem] rounded-lg border px-4 font-semibold transition-colors ${
                  pressed ? 'border-brand bg-brand text-on-brand' : 'border-line text-ink hover:border-ink'
                }`}
              >
                {item.label} <span className="font-normal">({item.count})</span>
              </button>
            )
          })}
          {skill && (
            <button
              type="button"
              onClick={() => onFilter({ kind: null, skill: null })}
              aria-label={`Retirer le filtre ${skill.name}`}
              className="inline-flex min-h-[2.75rem] items-center gap-2 rounded-lg border border-brand bg-brand px-4 font-semibold text-on-brand"
            >
              {skill.name} <span className="font-normal">({visible.length})</span> <Icon name="close" size={16} />
            </button>
          )}
        </div>
        <p className="sr-only" role="status">
          {shown.length} {shown.length > 1 ? 'projets affichés' : 'projet affiché'}
        </p>

        <ul className="mt-10 grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
          {shown.map((project, index) => (
            <ProjectItem
              key={project.slug}
              project={project}
              featured={unfiltered && index === 0}
              onOpen={onOpen}
            />
          ))}
        </ul>

        {shown.length < visible.length && (
          <button type="button" onClick={() => setExpanded(true)} className="btn btn-line mt-12">
            Voir les {visible.length} projets
          </button>
        )}
      </div>
    </section>
  )
}
