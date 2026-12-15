import { useState } from 'react'
import type { FormEvent } from 'react'
import { Check, MapPin, Phone, Clock } from 'lucide-react'
import Reveal from './Reveal'
import ClinicPhoneLinks from './ClinicPhoneLinks'
import { SCHEDULE_LABEL } from '../lib/clinic'
import { SERVICES } from '../lib/services'

// Éles bekötés: Web3Forms access key ide (https://web3forms.com, ingyenes).
// Amíg üres, a form demó-módban fut: csak a sikeres állapotot mutatja.
const WEB3FORMS_KEY = ''

export default function Contact() {
  const [name, setName] = useState('')
  const [sent, setSent] = useState(false)
  const [sending, setSending] = useState(false)

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    if (WEB3FORMS_KEY) {
      setSending(true)
      const data = new FormData(e.currentTarget)
      data.append('access_key', WEB3FORMS_KEY)
      data.append('subject', 'Cerere de programare online la Kronvet')
      try {
        await fetch('https://api.web3forms.com/submit', { method: 'POST', body: data })
      } finally {
        setSending(false)
      }
    }
    setSent(true)
  }

  const firstName = name.trim().split(' ')[0] || ''
  const submitLabel = WEB3FORMS_KEY ? 'Trimite cererea de programare' : 'Testează formularul'

  return (
    <section id="contact" className="bg-cream scroll-mt-20">
      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-12 px-5 pt-4 pb-20 md:pb-28 lg:grid-cols-[minmax(0,1fr)_420px]">
        <Reveal>
          <h2 className="font-display max-w-lg text-[34px] leading-[1.1] font-bold text-ink md:text-[44px]">
            Programează o vizită
          </h2>
          <p className="mt-4 max-w-md text-[16px] leading-relaxed text-inksoft">
            Sună la cabinet pentru programări. Pentru urgențe, folosește numărul din paranteză.
          </p>

          <ul className="mt-9 flex flex-col gap-4 text-[15px] text-ink">
            <li className="flex items-center gap-3">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-teal/10 text-teal">
                <Phone size={16} />
              </span>
              <ClinicPhoneLinks />
            </li>
            <li className="flex items-center gap-3">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-teal/10 text-teal">
                <MapPin size={16} />
              </span>
              Str. Veterinarului, Chinteni, jud. Cluj
            </li>
            <li className="flex items-center gap-3">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-teal/10 text-teal">
                <Clock size={16} />
              </span>
              {SCHEDULE_LABEL}
            </li>
          </ul>
        </Reveal>

        <Reveal delay={0.12}>
          {sent ? (
            <div className="flex h-full flex-col items-center justify-center rounded-2xl bg-surface p-10 text-center shadow-sm">
              <span className="flex h-14 w-14 items-center justify-center rounded-full bg-teal/10 text-teal">
                <Check size={28} strokeWidth={2.6} />
              </span>
              <p className="font-display mt-5 text-[24px] font-bold text-ink">
                Mulțumim{firstName ? `, ${firstName}` : ''}!
              </p>
              <p className="mt-2 max-w-xs text-[15px] leading-relaxed text-inksoft">
                {WEB3FORMS_KEY
                  ? 'Te sunăm pentru a confirma ora vizitei.'
                  : 'Ai testat formularul. Pentru o programare, sună la cabinet.'}
              </p>
              <ClinicPhoneLinks className="mt-2 justify-center text-[15px] text-ink" />
            </div>
          ) : (
            <form onSubmit={onSubmit} className="rounded-2xl bg-surface p-5 shadow-sm sm:p-7 md:p-8">
              <div className="flex flex-col gap-4">
                <label className="flex flex-col gap-1.5">
                  <span className="text-[13px] font-bold text-ink">Numele tău</span>
                  <input
                    type="text"
                    name="name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    autoComplete="name"
                    className="w-full min-w-0 rounded-lg border border-ink/15 bg-cream/50 px-4 py-3 text-[15px] text-ink outline-none focus:border-teal"
                    placeholder="ex. Ioana Pop"
                  />
                </label>
                <label className="flex flex-col gap-1.5">
                  <span className="text-[13px] font-bold text-ink">
                    Telefon <span className="text-accent">*</span>
                  </span>
                  <input
                    type="tel"
                    name="phone"
                    required
                    autoComplete="tel"
                    className="w-full min-w-0 rounded-lg border border-ink/15 bg-cream/50 px-4 py-3 text-[15px] text-ink outline-none focus:border-teal"
                    placeholder="07xx xxx xxx"
                  />
                </label>
                <label className="flex flex-col gap-1.5">
                  <span className="text-[13px] font-bold text-ink">Cu ce te putem ajuta?</span>
                  <select
                    name="service"
                    className="w-full min-w-0 rounded-lg border border-ink/15 bg-cream/50 px-4 py-3 text-[15px] text-ink outline-none focus:border-teal"
                    defaultValue={SERVICES[0].name}
                  >
                    {SERVICES.map(({ name }) => (
                      <option key={name}>{name}</option>
                    ))}
                    <option>Aș dori o recomandare</option>
                  </select>
                </label>
                <label className="flex flex-col gap-1.5">
                  <span className="text-[13px] font-bold text-ink">Despre animal (opțional)</span>
                  <textarea
                    name="message"
                    rows={3}
                    className="w-full min-w-0 resize-none rounded-lg border border-ink/15 bg-cream/50 px-4 py-3 text-[15px] text-ink outline-none focus:border-teal"
                    placeholder="ex. cățel de 2 ani, șchiopătează de ieri"
                  />
                </label>
                <button
                  type="submit"
                  disabled={sending}
                  className="mt-2 rounded-full bg-accent py-3.5 text-[16px] font-bold text-deep transition-colors hover:bg-accentsoft disabled:opacity-60"
                >
                  {sending ? 'Se trimite…' : submitLabel}
                </button>
                <p className="text-center text-[12px] text-inksoft">
                  {WEB3FORMS_KEY
                    ? 'Te contactăm pentru a confirma ora vizitei.'
                    : 'Formular demonstrativ. Programările se fac telefonic.'}
                </p>
              </div>
            </form>
          )}
        </Reveal>
      </div>
    </section>
  )
}
