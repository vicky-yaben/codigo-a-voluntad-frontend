import { useState } from 'react'
import { developmentRoles, SessionContext } from './SessionContext'

const STORAGE_KEY = 'codigo-a-voluntad:development-role'

function getInitialRole() {
  if (!import.meta.env.DEV) return 'guest'
  const storedRole = sessionStorage.getItem(STORAGE_KEY)
  return Object.hasOwn(developmentRoles, storedRole) ? storedRole : 'guest'
}

export default function SessionProvider({ children }) {
  const [role, setRole] = useState(getInitialRole)

  function setDevelopmentRole(nextRole) {
    if (!import.meta.env.DEV) return
    setRole(nextRole)
    sessionStorage.setItem(STORAGE_KEY, nextRole)
  }

  return (
    <SessionContext.Provider value={{ role, setDevelopmentRole }}>
      {children}
    </SessionContext.Provider>
  )
}
