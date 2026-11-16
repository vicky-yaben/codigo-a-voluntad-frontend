import { developmentRoles, useSession } from '../../context/SessionContext'
import Select from '../ui/Select'

export default function DevelopmentRoleSelector() {
  const { role, user, setDevelopmentRole } = useSession()
  if (user) return null

  return (
    <div className="development-role-selector">
      <label htmlFor="development-role">Vista de desarrollo</label>
      <Select
        id="development-role"
        value={role}
        onChange={event => setDevelopmentRole(event.target.value)}
      >
        {Object.entries(developmentRoles).map(([value, label]) => (
          <option key={value} value={value}>{label}</option>
        ))}
      </Select>
    </div>
  )
}
