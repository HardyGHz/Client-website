import { CLINIC_PHONE, CLINIC_PHONE_HREF, EMERGENCY_PHONE, EMERGENCY_PHONE_HREF } from '../lib/clinic'

export default function ClinicPhoneLinks({ className = '' }: { className?: string }) {
  return (
    <span className={`inline-flex flex-wrap items-baseline gap-x-2 tabular-nums ${className}`}>
      <a
        href={CLINIC_PHONE_HREF}
        aria-label={`Sună la cabinet: ${CLINIC_PHONE}`}
        className="inline-flex min-h-11 items-center font-bold underline-offset-4 hover:underline"
      >
        {CLINIC_PHONE}
      </a>
      <a
        href={EMERGENCY_PHONE_HREF}
        aria-label={`Sună la urgențe: ${EMERGENCY_PHONE}`}
        className="inline-flex min-h-11 items-center font-semibold underline-offset-4 hover:underline"
      >
        ({EMERGENCY_PHONE})
      </a>
    </span>
  )
}
