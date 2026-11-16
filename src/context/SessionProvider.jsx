import { useEffect, useRef, useState } from 'react'
import { developmentRoles, SessionContext } from './SessionContext'
import { API_URL, registrarCuenta } from '../api/auth'

const STORAGE_KEY = 'codigo-a-voluntad:development-role'

function getInitialRole() {
  if (!import.meta.env.DEV) return 'guest'
  const storedRole = sessionStorage.getItem(STORAGE_KEY)
  return Object.hasOwn(developmentRoles, storedRole) ? storedRole : 'guest'
}

export default function SessionProvider({ children }) {
  const [developmentRole, setRole] = useState(getInitialRole)
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)
  const [sessionError, setSessionError] = useState('')
  const restauracion = useRef(null)
  const role = user ? ({ colaborador: 'collaborator', colectivo: 'collective' }[user.role] || 'guest') : developmentRole

  useEffect(() => {
    const controller = new AbortController()
    restauracion.current = controller
    async function restaurar() {
      try {
        const respuesta = await fetch(`${API_URL}/auth/me`, { credentials: 'include', signal: controller.signal })
        if (respuesta.status === 401) return
        if (!respuesta.ok) throw new Error('No pudimos recuperar la sesión.')
        const datos = await respuesta.json()
        if (!controller.signal.aborted) setUser(datos.user)
      } catch (error) {
        if (!controller.signal.aborted) setSessionError(error.message || 'No pudimos recuperar la sesión.')
      } finally {
        if (!controller.signal.aborted) setLoading(false)
      }
    }
    restaurar()
    return () => controller.abort()
  }, [])

  async function register(datos) {
    const identidad = await registrarCuenta(datos)
    restauracion.current?.abort()
    setUser(identidad)
    setLoading(false)
    setSessionError('')
    sessionStorage.removeItem(STORAGE_KEY)
    setRole('guest')
    return identidad
  }

  function setDevelopmentRole(nextRole) {
    if (!import.meta.env.DEV || user) return
    setRole(nextRole)
    sessionStorage.setItem(STORAGE_KEY, nextRole)
  }

  return (
    <SessionContext.Provider value={{ role, user, loading, sessionError, register,
      collectiveId: user?.role === 'colectivo' ? user.profileId : null, setDevelopmentRole }}>
      {children}
    </SessionContext.Provider>
  )
}
