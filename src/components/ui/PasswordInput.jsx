import { useState } from 'react';
import { Eye, EyeOff } from 'lucide-react';
import Input from './Input';
import Button from './Button';

export default function PasswordInput({ id, disabled, visibilityLabel = 'contraseña', ...props }) {
  const [visible, setVisible] = useState(false);
  const accion = `${visible ? 'Ocultar' : 'Mostrar'} ${visibilityLabel}`;

  return <div className="ui-password" onBlur={event => {
    if (!event.currentTarget.contains(event.relatedTarget)) setVisible(false);
  }}>
    <Input {...props} id={id} type={visible ? 'text' : 'password'} disabled={disabled} />
    <Button type="button" variant="ghost" className="ui-password__toggle"
      aria-label={accion} title={accion} aria-controls={id} disabled={disabled}
      onClick={() => setVisible(actual => !actual)}>
      {visible ? <Eye size={20} aria-hidden="true" /> : <EyeOff size={20} aria-hidden="true" />}
    </Button>
    <span className="sr-only" role="status">{visible ? 'El campo se muestra en texto visible.' : ''}</span>
  </div>;
}
