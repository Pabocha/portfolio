import portrait from '../assets/portrait.webp'
import { facts } from '../data/profile'

export default function About() {
  return (
    <section id="a-propos" className="section bg-surface">
      <div className="wrap grid gap-12 md:grid-cols-[1fr_1.6fr] md:items-center">
        <img
          src={portrait}
          alt="Portrait de Pablo"
          loading="lazy"
          className="aspect-[5/6] w-full max-w-sm rounded-xl border-b-8 border-sun object-cover"
        />
        <div className="max-w-[42rem]">
          <h2 className="section-title">À propos</h2>
          <p className="mt-5 text-lg">
            Développeur full-stack, je crée des applications web performantes, prêtes à évoluer, et des applications
            mobiles. J&rsquo;aime travailler à l&rsquo;intersection du design et de l&rsquo;ingénierie.
          </p>
          <p className="mt-4 text-lg text-muted">
            Mon approche : comprendre le problème avant d&rsquo;écrire la première ligne, puis livrer une solution qui
            dure. Je suis à l&rsquo;aise aussi bien côté serveur que côté client.
          </p>
          <dl className="mt-8 grid gap-x-8 gap-y-5 sm:grid-cols-2">
            {facts.map(([label, value]) => (
              <div key={label}>
                <dt className="text-muted">{label}</dt>
                <dd className="font-semibold">{value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  )
}
