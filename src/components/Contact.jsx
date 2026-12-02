import { useRef, useState } from 'react'
import emailjs from '@emailjs/browser'
import { email, github, resume } from '../data/profile'

const empty = { name: '', email: '', message: '' }
const fields = [
  { name: 'name', label: 'Nom', type: 'text', autoComplete: 'name' },
  { name: 'email', label: 'E-mail', type: 'email', autoComplete: 'email' },
  { name: 'message', label: 'Message', rows: 6 },
]
const bigLink = 'text-xl font-semibold underline decoration-sun decoration-2 underline-offset-4'

function validate(form) {
  const errors = {}
  if (!form.name.trim()) errors.name = 'Indiquez votre nom.'
  if (!form.email.trim()) errors.email = 'Indiquez votre e-mail.'
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email))
    errors.email = 'Vérifiez le format, par exemple nom@domaine.com.'
  if (!form.message.trim()) errors.message = 'Écrivez votre message.'
  return errors
}

export default function Contact() {
  const formRef = useRef(null)
  const [form, setForm] = useState(empty)
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState('idle')
  const [copied, setCopied] = useState(false)

  const onChange = (event) => {
    const { name, value } = event.target
    setForm((current) => ({ ...current, [name]: value }))
    setErrors((current) => ({ ...current, [name]: undefined }))
    if (status !== 'sending') setStatus('idle')
  }

  const onSubmit = async (event) => {
    event.preventDefault()
    const found = validate(form)
    setErrors(found)
    const [firstError] = Object.keys(found)
    if (firstError) {
      formRef.current.querySelector(`#${firstError}`).focus()
      return
    }
    setStatus('sending')
    try {
      await emailjs.send('service_x92odoj', 'template_pum766k', form, 'lekPtoShq21k2CJVw')
      setForm(empty)
      setStatus('sent')
    } catch {
      setStatus('error')
    }
  }

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(email)
      setCopied(true)
      setTimeout(() => setCopied(false), 2500)
    } catch {
      setCopied(false)
    }
  }

  return (
    <section id="contact" className="on-panel section bg-panel text-white">
      <div className="wrap grid gap-12 lg:grid-cols-2">
        <div>
          <h2 className="section-title">Parlons de votre projet</h2>
          <p className="mt-4 max-w-[32rem] text-lg text-panel-soft">
            Projet freelance, mission, CDI ou CDD : décrivez-moi votre besoin, je suis ouvert à de nouvelles
            opportunités.
          </p>
          <dl className="mt-10 space-y-6">
            <div>
              <dt className="text-panel-soft">E-mail</dt>
              <dd className="flex flex-wrap items-center gap-x-4 gap-y-2">
                <a href={`mailto:${email}`} className={`break-all ${bigLink}`}>
                  {email}
                </a>
                <button
                  type="button"
                  onClick={copyEmail}
                  className="min-h-[2.75rem] rounded-lg border border-white/50 px-3 font-semibold transition-colors hover:bg-white hover:text-night"
                >
                  <span aria-live="polite">{copied ? 'Adresse copiée' : "Copier l'adresse"}</span>
                </button>
              </dd>
            </div>
            <div>
              <dt className="text-panel-soft">GitHub</dt>
              <dd>
                <a href={github.href} target="_blank" rel="noopener noreferrer" className={bigLink}>
                  {github.label}
                </a>
              </dd>
            </div>
            <div>
              <dt className="text-panel-soft">CV</dt>
              <dd>
                <a href={resume.href} download className={bigLink}>
                  {resume.label}
                </a>
              </dd>
            </div>
            <div>
              <dt className="text-panel-soft">Localisation</dt>
              <dd className="text-xl font-semibold">Liberté 6, Dakar, Sénégal</dd>
            </div>
          </dl>
        </div>

        <form ref={formRef} onSubmit={onSubmit} noValidate className="space-y-5">
          {fields.map(({ name, label, ...props }) => {
            const Field = props.rows ? 'textarea' : 'input'
            const errorId = `erreur-${name}`
            return (
              <div key={name}>
                <label htmlFor={name} className="mb-1.5 block font-semibold">
                  {label}
                </label>
                <Field
                  id={name}
                  name={name}
                  value={form[name]}
                  onChange={onChange}
                  required
                  aria-invalid={Boolean(errors[name])}
                  aria-describedby={errors[name] ? errorId : undefined}
                  className="field"
                  {...props}
                />
                {errors[name] && (
                  <p id={errorId} className="mt-1.5 font-medium text-sun">
                    {errors[name]}
                  </p>
                )}
              </div>
            )
          })}
          <button type="submit" disabled={status === 'sending'} className="btn btn-sun w-full disabled:opacity-60 sm:w-auto">
            {status === 'sending' ? 'Envoi en cours…' : 'Envoyer le message'}
          </button>
          <p role="status" className="font-medium">
            {status === 'sent' && 'Message envoyé. Je vous réponds par e-mail.'}
            {status === 'error' && (
              <span className="text-sun">
                L&rsquo;envoi a échoué. Vérifiez votre connexion et réessayez, ou écrivez à {email}.
              </span>
            )}
          </p>
        </form>
      </div>
    </section>
  )
}
