import { useEffect, useId, useState } from 'react';
import Snackbar from '@mui/material/Snackbar';
import Slide from '@mui/material/Slide';
import IconButton from '@mui/material/IconButton';
import { CircleAlert, CircleCheck, Info, TriangleAlert, X } from 'lucide-react';

const variants = {
  error: { color: 'danger', Icon: CircleAlert },
  success: { color: 'success', Icon: CircleCheck },
  warning: { color: 'warning', Icon: TriangleAlert },
  info: { color: 'primary', Icon: Info },
};
const OPEN_SNACKBAR_EVENT = 'app:open-snackbar';

export default function AppSnackbar({ children, severity = 'info', ...props }) {
  return <Notification key={`${severity}:${children}`} severity={severity} {...props}>{children}</Notification>;
}

function Notification({ children, severity, onClose, ...props }) {
  const id = useId();
  const [open, setOpen] = useState(true);
  const { color, Icon } = variants[severity];

  useEffect(() => {
    // Mostrar un aviso por vez, conservando el estado local y sin cola.
    const mostrarActual = event => setOpen(event.detail === id);
    window.addEventListener(OPEN_SNACKBAR_EVENT, mostrarActual);
    window.dispatchEvent(new CustomEvent(OPEN_SNACKBAR_EVENT, { detail: id }));
    return () => window.removeEventListener(OPEN_SNACKBAR_EVENT, mostrarActual);
  }, [id]);

  function cerrar(event, reason) {
    if (reason !== 'clickaway') setOpen(false);
  }

  return <Snackbar
    open={open}
    onClose={cerrar}
    autoHideDuration={5000}
    anchorOrigin={{ vertical: 'top', horizontal: 'center' }}
    slots={{ transition: Slide }}
    slotProps={{
      transition: { direction: 'down', onExited: () => onClose?.() },
      content: {
        ...props,
        sx: {
          alignContent: 'center', boxShadow: 'none',
          flexWrap: 'nowrap', minWidth: 0, width: '100%',
          border: '1px solid', borderColor: `var(--color-${color})`,
          borderRadius: 'var(--radius-control)',
          color: `var(--color-${color})`, bgcolor: `var(--color-${color}-soft)`,
          fontFamily: 'var(--font-family)', fontSize: '14px', lineHeight: 1.6,
          '& .MuiSnackbarContent-message': { display: 'flex', alignItems: 'center', gap: 1, minWidth: 0, overflowWrap: 'anywhere' },
          '& .MuiSnackbarContent-message > svg': { flexShrink: 0 },
          '& .MuiSnackbarContent-action': { alignSelf: 'center' },
        },
      },
    }}
    sx={{ maxWidth: '560px' }}
    message={<><Icon size={22} aria-hidden="true" /><span>{children}</span></>}
    action={<IconButton size="small" color="inherit" aria-label="Cerrar aviso" onClick={cerrar}><X size={18} /></IconButton>}
  />;
}
