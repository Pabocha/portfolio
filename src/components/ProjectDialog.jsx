import { useEffect, useRef, useState } from 'react'
import { projects } from '../data/projects'
import Icon from './Icon'
import ProjectCover from './ProjectCover'

const arrow =
  'absolute top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-night text-white transition-colors hover:bg-panel'

function Gallery({ project, index, onStep, onIndex }) {
  const { images, title } = project

  if (!images.length) {
    return (
      <div className="overflow-hidden rounded-xl">
        <ProjectCover project={project} />
      </div>
    )
  }

  return (
    <div>
      <div className="relative overflow-hidden rounded-xl bg-surface">
        <img
          src={images[index]}
          alt={`${title}, écran ${index + 1} sur ${images.length}`}
          className="aspect-[4/3] w-full object-contain sm:aspect-[16/10]"
        />
        {images.length > 1 && (
          <>
            <button type="button" onClick={() => onStep(-1)} aria-label="Image précédente" className={`${arrow} left-3`}>
              <Icon name="prev" />
            </button>
            <button type="button" onClick={() => onStep(1)} aria-label="Image suivante" className={`${arrow} right-3`}>
              <Icon name="next" />
            </button>
          </>
        )}
      </div>
      {images.length > 1 && (
        <div className="mt-3 flex gap-2 overflow-x-auto p-1">
          {images.map((src, i) => (
            <button
              key={src}
              type="button"
              onClick={() => onIndex(i)}
              aria-label={`Voir l'image ${i + 1}`}
              aria-current={i === index ? 'true' : undefined}
              className={`h-14 w-20 shrink-0 overflow-hidden rounded-md border-2 ${
                i === index ? 'border-brand' : 'border-line opacity-70 hover:opacity-100'
              }`}
            >
              <img src={src} alt="" className="h-full w-full object-cover object-top" />
            </button>
          ))}
        </div>
      )}
    </div>
  )
}

export default function ProjectDialog({ project, onOpen, onClose }) {
  const dialogRef = useRef(null)
  const [image, setImage] = useState(0)
  const count = project.images.length
  const position = projects.indexOf(project)
  const previous = projects[(position - 1 + projects.length) % projects.length]
  const next = projects[(position + 1) % projects.length]

  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog.open) dialog.showModal()
  }, [])

  const step = (delta) => setImage((current) => (current + delta + count) % count)

  const onKeyDown = (event) => {
    if (count < 2) return
    if (event.key === 'ArrowLeft') step(-1)
    if (event.key === 'ArrowRight') step(1)
  }

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="titre-projet"
      onCancel={(event) => {
        event.preventDefault()
        onClose()
      }}
      onClick={(event) => event.target === dialogRef.current && onClose()}
      onKeyDown={onKeyDown}
      className="m-auto h-[100dvh] max-h-none w-full max-w-none overflow-y-auto bg-page p-0 text-ink sm:h-auto sm:max-h-[92dvh] sm:w-[calc(100%-3rem)] sm:max-w-5xl sm:rounded-2xl"
    >
      <div className="sticky top-0 z-10 flex items-center justify-between gap-4 border-b border-line bg-page px-5 py-3 sm:px-8">
        <h2 id="titre-projet" className="text-xl sm:text-2xl">
          {project.title}
        </h2>
        <button type="button" onClick={onClose} className="icon-btn shrink-0" aria-label="Fermer la fiche">
          <Icon name="close" size={24} />
        </button>
      </div>

      <div className="px-5 py-6 sm:px-8 sm:py-8">
        <Gallery project={project} index={image} onStep={step} onIndex={setImage} />

        <div className="mt-8 grid gap-10 lg:grid-cols-[1.6fr_1fr]">
          <div className="max-w-[40rem]">
            <p className="text-lg">{project.details}</p>
            <h3 className="mt-8 text-lg">Points forts</h3>
            <ul className="mt-3 list-disc space-y-1.5 pl-5 text-muted marker:text-brand">
              {project.highlights.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <h3 className="mt-8 text-lg">Le défi</h3>
            <p className="mt-2 text-muted">{project.challenge}</p>
          </div>

          <aside className="self-start rounded-xl bg-surface p-6">
            {project.status && <p className="mb-5 font-semibold">{project.status}</p>}
            {(project.demo || project.repo) && (
              <div className="mb-6 flex flex-col gap-3">
                {project.demo && (
                  <a href={project.demo} target="_blank" rel="noopener noreferrer" className="btn btn-brand">
                    {project.demo.includes('play.google.com') ? 'Voir sur Google Play' : 'Voir le site'}
                    <Icon name="external" size={18} />
                  </a>
                )}
                {project.repo && (
                  <a href={project.repo} target="_blank" rel="noopener noreferrer" className="btn btn-line">
                    Voir le code <Icon name="external" size={18} />
                  </a>
                )}
              </div>
            )}
            <h3 className="text-base">Technologies</h3>
            <ul className="mt-2 space-y-1 text-muted">
              {project.tech.map((name) => (
                <li key={name}>{name}</li>
              ))}
            </ul>
          </aside>
        </div>

        <nav aria-label="Autres projets" className="mt-10 flex justify-between gap-6 border-t border-line pt-6">
          <button type="button" onClick={() => onOpen(previous.slug)} className="text-link flex items-center gap-1.5 text-left">
            <Icon name="prev" size={18} /> {previous.title}
          </button>
          <button type="button" onClick={() => onOpen(next.slug)} className="text-link flex items-center gap-1.5 text-right">
            {next.title} <Icon name="next" size={18} />
          </button>
        </nav>
      </div>
    </dialog>
  )
}
