import { useState, useEffect } from 'react'
import { blink } from '../lib/blink'

export function useAuth() {
  const [user, setUser] = useState<any>(null)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const unsubscribe = blink.auth.onAuthStateChanged((state) => {
      setUser(state.user)
      if (!state.isLoading) setIsLoading(false)
    })
    return unsubscribe
  }, [])

  const login = () => blink.auth.login(window.location.origin)
  const logout = () => blink.auth.signOut()

  return { user, isLoading, login, logout, isAuthenticated: !!user }
}
