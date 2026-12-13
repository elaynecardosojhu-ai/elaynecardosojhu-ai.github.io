import { useEffect, useState } from 'react'
import { supabase } from '../lib/supabaseClient'
import './VisitorCounter.css'

const VISITOR_ID_KEY = 'portfolio-visitor-id'
const SESSION_LOGGED_KEY = 'portfolio-visit-logged'

function getVisitorId(): string {
  let id = window.localStorage.getItem(VISITOR_ID_KEY)
  if (!id) {
    id = crypto.randomUUID()
    window.localStorage.setItem(VISITOR_ID_KEY, id)
  }
  return id
}

interface LastVisitor {
  city: string | null
  country: string | null
}

// Footer widget: logs this browser as a visit (once per session), then shows
// a running total plus where the most recent *other* visitor came from.
// Requires Supabase env vars — renders nothing if they aren't configured.
export default function VisitorCounter() {
  const [totalVisits, setTotalVisits] = useState<number | null>(null)
  const [lastVisitor, setLastVisitor] = useState<LastVisitor | null>(null)

  useEffect(() => {
    if (!supabase) return
    const visitorId = getVisitorId()

    async function run() {
      if (!supabase) return

      if (!window.sessionStorage.getItem(SESSION_LOGGED_KEY)) {
        let country: string | null = null
        let city: string | null = null
        try {
          const res = await fetch('https://ipwho.is/')
          const geo = await res.json()
          if (geo.success) {
            country = geo.country ?? null
            city = geo.city ?? null
          } else {
            console.error('VisitorCounter: geo lookup unsuccessful', geo)
          }
        } catch (geoError) {
          // Geo lookup is best-effort — still log the visit without location.
          console.error('VisitorCounter: geo lookup failed', geoError)
        }
        const { error: insertError } = await supabase
          .from('visits')
          .insert({ visitor_id: visitorId, country, city })
        if (insertError) {
          console.error('VisitorCounter: insert failed', insertError)
        } else {
          window.sessionStorage.setItem(SESSION_LOGGED_KEY, '1')
        }
      }

      const { data: visitorRows, error: countError } = await supabase.from('visits').select('visitor_id')
      if (countError) console.error('VisitorCounter: count failed', countError)
      const uniqueVisitors = new Set(visitorRows?.map((row) => row.visitor_id)).size
      setTotalVisits(uniqueVisitors)

      const { data, error: lastError } = await supabase
        .from('visits')
        .select('country, city')
        .neq('visitor_id', visitorId)
        .order('created_at', { ascending: false })
        .limit(1)
      if (lastError) console.error('VisitorCounter: last visitor query failed', lastError)

      if (data && data.length > 0) {
        setLastVisitor({ city: data[0].city, country: data[0].country })
      }
    }
    run()
  }, [])

  if (!supabase || totalVisits === null) return null

  const lastVisitorLabel = lastVisitor ? [lastVisitor.city, lastVisitor.country].filter(Boolean).join(', ') : null

  return (
    <footer className="visitor-counter">
      <span>
        {totalVisits.toLocaleString()} unique visitor{totalVisits === 1 ? '' : 's'} so far
      </span>
      {lastVisitorLabel && <span>· Last visitor from {lastVisitorLabel}</span>}
    </footer>
  )
}
