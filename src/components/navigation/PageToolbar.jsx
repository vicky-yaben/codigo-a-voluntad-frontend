import { Bell } from 'lucide-react';
import Button from '../ui/Button';

export default function PageToolbar({
  children,
  initials,
  notificationCount,
  notificationsTo,
  active = false,
  profileLabel = 'Menú de usuario',
}) {
  return (
    <header className="top-bar">
      <nav aria-label="Migas de pan" className="breadcrumbs">
        <ol>{children}</ol>
      </nav>
      <div className="top-bar-actions">
        <Button
          variant="icon"
          to={notificationsTo}
          className={`btn-notification${active ? ' active-notification' : ''}`}
          aria-label={notificationCount > 0
            ? `Notificaciones, ${notificationCount} sin leer`
            : 'Notificaciones, sin notificaciones nuevas'}
        >
          <Bell size={18} aria-hidden="true" />
          {notificationCount > 0 && (
            <span className="badge-count" aria-hidden="true">{notificationCount}</span>
          )}
        </Button>
        <Button variant="ghost" className="btn-profile" aria-label={profileLabel}>
          <span className="avatar">{initials}</span>
        </Button>
      </div>
    </header>
  );
}
