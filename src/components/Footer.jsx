import { useEffect, useState } from 'react'
import { profile } from '../data'

const tz = 'Europe/Amsterdam'
const datumFmt = new Intl.DateTimeFormat('nl-NL', {
  weekday: 'long', day: 'numeric', month: 'long', year: 'numeric', timeZone: tz,
})
const tijdFmt = new Intl.DateTimeFormat('nl-NL', {
  hour: '2-digit', minute: '2-digit', second: '2-digit', timeZone: tz,
})

export default function Footer() {
  const [now, setNow] = useState(() => new Date())

  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 1000)
    return () => clearInterval(id)
  }, [])

  return (
    <footer className="bg-(--surface) border-t border-(--bordercolor) py-6">
      <div className="container px-6 flex flex-col gap-2 md:flex-row md:items-center md:justify-between text-sm text-(--muted)">
        <p>© {now.getFullYear()} {profile.name}</p>
        <p>
          <time dateTime={now.toISOString()} className="tabular-nums">
            {profile.location.split(',')[0]} · {datumFmt.format(now)} · <span className="text-(--accent)">{tijdFmt.format(now)}</span>
          </time>
        </p>
      </div>
    </footer>
  )
}
