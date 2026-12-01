import { projects } from '../data/projects'
import { skillGroups, usesSkill } from '../data/profile'

function Skill({ skill, onSelect }) {
  const count = projects.filter((project) => usesSkill(project, skill)).length

  if (!count) {
    return <span className="inline-flex min-h-[2.75rem] items-center px-2 font-semibold">{skill.name}</span>
  }

  return (
    <button
      type="button"
      onClick={() => onSelect(skill)}
      className="inline-flex min-h-[2.75rem] items-center gap-3 rounded-lg border border-line bg-page px-4 font-semibold transition-colors hover:border-brand hover:text-brand"
    >
      {skill.name}
      <span className="text-sm font-normal text-muted">
        {count} {count > 1 ? 'projets' : 'projet'}
      </span>
    </button>
  )
}

export default function Skills({ onSelect }) {
  return (
    <section id="competences" className="section bg-surface">
      <div className="wrap">
        <h2 className="section-title">Compétences</h2>
        <p className="mt-3 max-w-[38rem] text-lg text-muted">
          Choisissez une technologie pour voir les projets où je l&rsquo;ai utilisée.
        </p>

        <dl className="mt-10 border-t border-line">
          {skillGroups.map((group) => (
            <div
              key={group.title}
              className="grid gap-x-8 gap-y-4 border-b border-line py-6 md:grid-cols-[14rem_1fr]"
            >
              <dt className="text-xl font-bold md:pt-1.5">{group.title}</dt>
              <dd className="flex flex-wrap gap-2.5">
                {group.skills.map((skill) => (
                  <Skill key={skill.name} skill={skill} onSelect={onSelect} />
                ))}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
