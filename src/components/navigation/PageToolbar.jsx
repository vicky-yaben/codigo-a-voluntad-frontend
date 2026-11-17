import { Link } from 'react-router';
import { getHomePath, useSession } from '../../context/SessionContext';

export default function PageToolbar({ children }) {
  const { role } = useSession();
  return (
    <header className="top-bar">
      <nav aria-label="Migas de pan" className="breadcrumbs">
        <ol>
          <li><Link to={getHomePath(role)}>Inicio</Link></li>
          {children}
        </ol>
      </nav>
    </header>
  );
}
