import { experiences } from '../data/profile'
import { findProject } from '../data/projects'

export default function Experience({ onOpen }) {
  return (
    <section id="parcours" className="section">
      <div className="wrap">
        <h2 className="section-title">Parcours</h2>

        <ol className="mt-10 border-t border-line">
          {experiences.map((item) => (
            <li
              key={item.role}
              className="grid gap-x-8 gap-y-3 border-b border-line py-8 md:grid-cols-[14rem_1fr]"
            >
              <p className="font-semibold text-brand md:pt-1">{item.period}</p>
              <div className="max-w-[44rem]">
                <h3 className="text-2xl">{item.role}</h3>
                <p className="mt-0.5 font-medium">{item.company}</p>
                <p className="mt-4">{item.summary}</p>
                <ul className="mt-3 list-disc space-y-1.5 pl-5 text-muted marker:text-brand">
                  {item.points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
                {item.projects.length > 0 && (
                  <div className="mt-5 flex flex-wrap gap-x-5 gap-y-1">
                    {item.projects.map(findProject).map((project) => (
                      <button
                        key={project.slug}
                        type="button"
                        onClick={() => onOpen(project.slug)}
                        className="text-link py-2"
                      >
                        Voir {project.title}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
