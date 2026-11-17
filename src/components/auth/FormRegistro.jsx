import AppSnackbar from '../ui/AppSnackbar';
import { useId } from 'react';
import Input from '../ui/Input';
import PasswordInput from '../ui/PasswordInput';

export default function FormRegistro({
    usuario, password, confirmacionPassword, onChange, usuarioRef, error, onCloseError, autoFocus = false
}) {
    const id = useId();
    const errorId = `${id}-error`;

    return (
        <>
            <div className="form-field form-field--full">
                <label htmlFor={`${id}-usuario`}>Usuario de acceso *</label>
                <Input
                    ref={usuarioRef}
                    id={`${id}-usuario`}
                    name="usuario"
                    autoComplete="username"
                    autoFocus={autoFocus}
                    value={usuario}
                    onChange={onChange}
                    minLength={3}
                    maxLength={50}
                    required
                    aria-describedby={`${id}-usuario-ayuda${error ? ` ${errorId}` : ''}`}
                />
                <p id={`${id}-usuario-ayuda`}>Usá entre 3 y 50 caracteres. Podés elegir un alias.</p>
            </div>
            <div className="form-field">
                <label htmlFor={`${id}-password`}>Contraseña *</label>
                <PasswordInput
                    id={`${id}-password`}
                    name="password"
                    autoComplete="new-password"
                    value={password}
                    onChange={onChange}
                    minLength={8}
                    required
                    aria-describedby={`${id}-password-ayuda${error ? ` ${errorId}` : ''}`}
                />
                <p id={`${id}-password-ayuda`}>Mínimo 8 caracteres y máximo 72 bytes.</p>
            </div>
            <div className="form-field">
                <label htmlFor={`${id}-confirmacion`}>Repetir contraseña *</label>
                <PasswordInput
                    id={`${id}-confirmacion`}
                    name="confirmacionPassword"
                    visibilityLabel="confirmación de contraseña"
                    autoComplete="new-password"
                    value={confirmacionPassword}
                    onChange={onChange}
                    required
                    aria-describedby={error ? errorId : undefined}
                />
            </div>
            {error && <AppSnackbar id={errorId} severity="error" onClose={onCloseError}>{error}</AppSnackbar>}
        </>
    );
}
