import { findProject } from '../data/projects'
import { resume } from '../data/profile'
import Icon from './Icon'

const web = findProject('e-commerce-web')
const mobile = findProject('e-commerce-mobile')

export default function Hero({ onOpen }) {
  return (
    <section id="accueil" className="on-panel bg-panel text-white">
      <div className="wrap grid gap-x-12 gap-y-14 pt-14 sm:pt-16 lg:grid-cols-[1fr_1.15fr] lg:items-end">
        <div className="lg:pb-16 lg:pt-4">
          <h1 className="text-[2.6rem] leading-[1.05] sm:text-[3.4rem]">
            Je construis des applications web et mobiles, de l&rsquo;API à l&rsquo;écran.
          </h1>
          <p className="mt-6 max-w-[34rem] text-lg text-panel-soft">
            Je suis Pablo, développeur full-stack à Dakar. Je travaille avec Django, React, Flutter et WordPress pour
            des entreprises et des associations en Afrique de l&rsquo;Ouest et centrale.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href="#projets" className="btn btn-sun">
              Voir les projets
            </a>
            <a href="#contact" className="btn border border-white/50 text-white hover:bg-white hover:text-night">
              Me contacter
            </a>
            <a
              href={resume.href}
              download
              className="btn border border-white/50 text-white hover:bg-white hover:text-night"
            >
              <Icon name="download" size={18} /> Mon CV
            </a>
          </div>
          <p className="mt-8 flex items-center gap-2.5 text-panel-soft">
            <span className="h-2.5 w-2.5 rounded-full bg-sun" aria-hidden="true" />
            Disponible pour de nouveaux projets
          </p>
        </div>

        {/* Une application web et une application mobile : le métier montré plutôt que décrit. */}
        <div className="relative z-10 -mb-8 pr-10 sm:pr-16 lg:-mb-16 lg:pr-0">
          <button
            type="button"
            onClick={() => onOpen(web.slug)}
            aria-label={`Voir le projet ${web.title}`}
            className="hero-window block w-full overflow-hidden rounded-xl shadow-[0_24px_48px_rgb(6_14_52/0.45)]"
          >
            <img src={web.images[0]} alt="" width="1262" height="855" className="w-full" />
          </button>
          <button
            type="button"
            onClick={() => onOpen(mobile.slug)}
            aria-label={`Voir le projet ${mobile.title}`}
            className="hero-phone absolute -bottom-4 right-0 block w-[26%] max-w-[10.5rem] lg:-right-6 overflow-hidden rounded-[1.4rem] border-[5px] border-night shadow-[0_16px_36px_rgb(6_14_52/0.5)]"
          >
            <img src={mobile.images[0]} alt="" width="489" height="1036" className="w-full" />
          </button>
        </div>
      </div>
      <div className="h-4 bg-sun" aria-hidden="true" />
    </section>
  )
}
