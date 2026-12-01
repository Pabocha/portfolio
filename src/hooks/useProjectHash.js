import { useCallback, useEffect, useState } from 'react'
import { findProject } from '../data/projects'

const PREFIX = '#projet/'

function readHash() {
  const { hash } = window.location
  return hash.startsWith(PREFIX) ? findProject(hash.slice(PREFIX.length)) || null : null
}

/** Projet ouvert, gardé dans l'adresse : le lien se partage et « Retour » ferme la fiche. */
export function useProjectHash() {
  const [project, setProject] = useState(readHash)

  useEffect(() => {
    const sync = () => setProject(readHash())
    window.addEventListener('popstate', sync)
    return () => window.removeEventListener('popstate', sync)
  }, [])

  const open = useCallback((slug) => {
    const method = readHash() ? 'replaceState' : 'pushState'
    window.history[method](null, '', PREFIX + slug)
    setProject(findProject(slug))
  }, [])

  const close = useCallback(() => {
    if (readHash()) window.history.replaceState(null, '', window.location.pathname + window.location.search)
    setProject(null)
  }, [])

  return { project, open, close }
}
