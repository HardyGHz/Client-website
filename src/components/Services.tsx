import { ArrowUpRight } from 'lucide-react'
import Reveal from './Reveal'
import { SERVICES } from '../lib/services'

export default function Services() {
  return (
    <section id="servicii" className="bg-cream scroll-mt-20">
      <div className="mx-auto max-w-6xl px-5 py-20 md:py-28">
        <Reveal>
          <h2 className="font-display text-[34px] leading-[1.1] font-bold text-ink md:text-[46px]">
            Servicii veterinare
          </h2>
        </Reveal>

        <div className="mt-8 border-t border-ink/10">
          {SERVICES.map(({ name, description }, i) => (
            <Reveal key={name} delay={i * 0.05}>
              <a
                href="#contact"
                className="group grid grid-cols-[1fr_auto] items-baseline gap-x-5 gap-y-1 border-b border-ink/10 py-6 transition-colors hover:bg-surface/60 min-[800px]:grid-cols-[16rem_1fr_auto] min-[800px]:gap-x-8 md:px-4"
              >
                <h3 className={`col-start-1 row-start-1 font-display text-[22px] leading-tight font-bold text-ink md:text-[26px] ${description ? '' : 'min-[800px]:col-span-2'}`}>
                  {name}
                </h3>
                {description && (
                  <p className="col-span-2 col-start-1 row-start-2 max-w-xl text-[15px] leading-relaxed text-inksoft min-[800px]:col-span-1 min-[800px]:col-start-2 min-[800px]:row-start-1">
                    {description}
                  </p>
                )}
                <ArrowUpRight
                  size={20}
                  className="col-start-2 row-start-1 self-center text-teal transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 min-[800px]:col-start-3"
                  aria-hidden
                />
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
