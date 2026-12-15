import { Star, ShieldCheck, CalendarClock, Siren } from 'lucide-react'
import Reveal from './Reveal'
import ClinicPhoneLinks from './ClinicPhoneLinks'
import { SCHEDULE_LABEL } from '../lib/clinic'

const ITEMS = [
  {
    icon: Star,
    title: '4.9 / 5 pe Google',
    text: '89 de recenzii, nicio notă de 1 sau 2 stele',
  },
  {
    icon: ShieldCheck,
    title: 'Peste 10 ani în Chinteni',
    text: 'Cabinet înregistrat CMV din 2015',
  },
  { icon: Siren, title: 'Cabinet și urgențe' },
  {
    icon: CalendarClock,
    title: SCHEDULE_LABEL,
    text: 'Confirmă telefonic ora vizitei',
  },
]

export default function TrustStrip() {
  return (
    <section className="bg-cream">
      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-x-5 gap-y-7 px-5 py-14 sm:grid-cols-2 xl:grid-cols-4">
        {ITEMS.map((item, i) => (
          <Reveal key={item.title} delay={i * 0.06}>
            <div className="flex items-start gap-3.5">
              <span className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-teal/10 text-teal">
                <item.icon size={19} strokeWidth={2.2} />
              </span>
              <div>
                <p className="font-display text-[16px] font-bold text-ink">{item.title}</p>
                {item.text ? (
                  <p className="text-[14px] text-inksoft">{item.text}</p>
                ) : (
                  <ClinicPhoneLinks className="text-[14px] text-ink" />
                )}
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
