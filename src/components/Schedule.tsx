import { MapPin, Siren } from 'lucide-react'
import Reveal from './Reveal'
import ClinicPhoneLinks from './ClinicPhoneLinks'
import { SCHEDULE_LABEL } from '../lib/clinic'

export default function Schedule() {
  return (
    <section id="program" className="bg-cream scroll-mt-20">
      <div className="mx-auto grid max-w-6xl items-center gap-8 px-5 py-20 md:py-28 lg:grid-cols-2 lg:gap-12">
        <Reveal>
          <h2 className="font-display max-w-lg text-[34px] leading-[1.1] font-bold text-ink md:text-[44px]">
            {SCHEDULE_LABEL}
          </h2>
          <p className="mt-4 max-w-md text-[16px] leading-relaxed text-inksoft">
            Sună la cabinet înainte de vizită pentru a stabili o oră potrivită.
          </p>
          <a
            href="https://www.google.com/maps/search/?api=1&query=Kronvet&query_place_id=ChIJObmJUGIISUcRN-uwnlDxfDA"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-5 inline-flex min-h-11 items-center gap-2 text-[14px] font-bold text-teal underline-offset-4 hover:underline"
          >
            <MapPin size={16} className="shrink-0" aria-hidden />
            Str. Veterinarului, Chinteni — deschide în Google Maps
          </a>
        </Reveal>

        <Reveal delay={0.12}>
          <div className="rounded-2xl bg-deep p-6 sm:p-8 lg:p-10">
            <div className="flex items-center gap-3">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-accent/15 text-accentsoft">
                <Siren size={22} strokeWidth={2.2} aria-hidden />
              </span>
              <h3 className="font-display text-[24px] leading-tight font-bold text-cream sm:text-[28px]">
                Cabinet și urgențe
              </h3>
            </div>
            <p className="mt-4 text-[15px] leading-relaxed text-cream/75">
              Pentru urgențe, sună la numărul din paranteză.
            </p>
            <div className="mt-5 inline-flex rounded-xl bg-accent px-4 py-1 text-[16px] text-deep">
              <ClinicPhoneLinks />
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
