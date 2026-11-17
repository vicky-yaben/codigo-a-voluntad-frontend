import { useLocation, useNavigate } from 'react-router';
import AppSnackbar from './AppSnackbar';

// El aviso viaja con la navegación y se elimina al cerrarlo, sin estado global.
export default function NavigationFeedback() {
  const location = useLocation();
  const navigate = useNavigate();
  const feedback = location.state?.feedback;
  function cerrar() {
    const state = { ...location.state };
    delete state.feedback;
    navigate(`${location.pathname}${location.search}${location.hash}`, { replace: true, state });
  }
  return feedback ? <AppSnackbar key={location.key} severity={feedback.severity} onClose={cerrar}>
    {feedback.message}
  </AppSnackbar> : null;
}
