import { Bell } from 'lucide-react';
import Button from '../ui/Button';
import { Link } from 'react-router';
import { getHomePath, getProfileEditPath, useSession } from '../../context/SessionContext';

export default function PageToolbar({
  children,
  initials,
  notificationCount,
  notificationsTo = '/notificaciones',
  active = false,
  profileLabel = 'Editar mi perfil',
}) {
  const { role, user } = useSession();
  return (
    <header className="top-bar">
      <nav aria-label="Migas de pan" className="breadcrumbs">
        <ol>
          <li><Link to={getHomePath(role)}>Inicio</Link></li>
          {children}
        </ol>
      </nav>
      <div className="top-bar-actions">
        <Button
          variant="icon"
          to={notificationsTo}
          className={`btn-notification${active ? ' active-notification' : ''}`}
          aria-label={notificationCount == null
            ? 'Notificaciones'
            : notificationCount > 0
              ? `Notificaciones, ${notificationCount} sin leer`
              : 'Notificaciones, sin notificaciones nuevas'}
        >
          <Bell size={18} aria-hidden="true" />
          {notificationCount > 0 && (
            <span className="badge-count" aria-hidden="true">{notificationCount}</span>
          )}
        </Button>
        <Button variant="ghost" to={getProfileEditPath(user)} className="btn-profile" aria-label={profileLabel}>
          <span className="avatar">{initials}</span>
        </Button>
      </div>
    </header>
  );
}
