import { useEffect, useState } from 'react'
import { api } from './api'

// The signed-in admin's session: undefined while checking, then null or a session.
export default function useSession() {
  const [session, setSession] = useState(undefined)

  useEffect(() => {
    let alive = true
    api.getSession().then((s) => alive && setSession(s ?? null))
    const unsubscribe = api.onAuthChange((_event, s) => setSession(s ?? null))
    return () => {
      alive = false
      unsubscribe()
    }
  }, [])

  return session
}
